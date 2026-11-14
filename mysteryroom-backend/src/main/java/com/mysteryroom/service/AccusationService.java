package com.mysteryroom.service;

import com.mysteryroom.dto.*;
import com.mysteryroom.entity.*;
import com.mysteryroom.exception.InvalidActionException;
import com.mysteryroom.exception.ResourceNotFoundException;
import com.mysteryroom.repository.*;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

/**
 * Service orchestrating accusations, solution evaluation, scoring, and history logs.
 */
@Service
public class AccusationService {

    private final AccusationRepository accusationRepository;
    private final InvestigationRepository investigationRepository;
    private final MysteryCaseRepository caseRepository;
    private final SuspectRepository suspectRepository;
    private final EvidenceRepository evidenceRepository;
    private final PuzzleRepository puzzleRepository;
    private final UserRepository userRepository;
    private final ScoringService scoringService;

    public AccusationService(AccusationRepository accusationRepository,
                             InvestigationRepository investigationRepository,
                             MysteryCaseRepository caseRepository,
                             SuspectRepository suspectRepository,
                             EvidenceRepository evidenceRepository,
                             PuzzleRepository puzzleRepository,
                             UserRepository userRepository,
                             ScoringService scoringService) {
        this.accusationRepository = accusationRepository;
        this.investigationRepository = investigationRepository;
        this.caseRepository = caseRepository;
        this.suspectRepository = suspectRepository;
        this.evidenceRepository = evidenceRepository;
        this.puzzleRepository = puzzleRepository;
        this.userRepository = userRepository;
        this.scoringService = scoringService;
    }

    @Transactional
    public InvestigationResultResponse submitAccusation(Long investigationId, AccusationRequest request, String username) {
        Investigation investigation = investigationRepository.findById(investigationId)
            .orElseThrow(() -> new ResourceNotFoundException("Investigation not found: " + investigationId));

        if (!investigation.getUser().getUsername().equals(username)) {
            throw new AccessDeniedException("You do not have access to this investigation.");
        }

        if (investigation.getStatus() == InvestigationStatus.COMPLETED) {
            throw new InvalidActionException("This investigation is already completed. Further accusations are blocked.");
        }

        if (accusationRepository.findByInvestigationId(investigationId).isPresent()) {
            throw new InvalidActionException("An accusation has already been submitted for this investigation.");
        }

        MysteryCase mc = investigation.getMysteryCase();

        // 1. Validate accused suspect
        Suspect accusedSuspect = suspectRepository.findById(request.getSuspectId())
            .orElseThrow(() -> new ResourceNotFoundException("Suspect not found: " + request.getSuspectId()));

        if (!accusedSuspect.getMysteryCase().getId().equals(mc.getId())) {
            throw new InvalidActionException("Accused suspect does not belong to this mystery case.");
        }

        // 2. Validate supporting evidence - player can only attach evidence they actually discovered!
        Set<Evidence> discoveredSet = investigation.getDiscoveredEvidence();
        Set<Evidence> selectedEvidence = new HashSet<>();

        if (request.getEvidenceIds() != null && !request.getEvidenceIds().isEmpty()) {
            for (Long evId : request.getEvidenceIds()) {
                Evidence ev = evidenceRepository.findById(evId)
                    .orElseThrow(() -> new ResourceNotFoundException("Evidence not found: " + evId));
                if (!discoveredSet.contains(ev)) {
                    throw new InvalidActionException("You cannot submit evidence that you have not discovered yet!");
                }
                selectedEvidence.add(ev);
            }
        }

        // 3. Evaluate correctness
        boolean isCulpritCorrect = accusedSuspect.getId().equals(mc.getCulpritSuspectId());
        boolean isMotiveCorrect = mc.getCorrectMotive().trim().equalsIgnoreCase(request.getMotive().trim());

        // 4. Calculate key vs non-key evidence
        List<Evidence> allCaseEvidence = evidenceRepository.findByMysteryCaseId(mc.getId());
        List<Evidence> keyEvidenceList = allCaseEvidence.stream()
            .filter(Evidence::isKeyEvidence)
            .collect(Collectors.toList());

        int totalKeyCount = keyEvidenceList.size();
        int selectedKeyCount = 0;
        int selectedWrongCount = 0;

        for (Evidence ev : selectedEvidence) {
            if (ev.isKeyEvidence()) {
                selectedKeyCount++;
            } else {
                selectedWrongCount++;
            }
        }

        List<Puzzle> allCasePuzzles = puzzleRepository.findByMysteryCaseId(mc.getId());

        ScoreBreakdown breakdown = scoringService.calculateScore(
            isCulpritCorrect,
            isMotiveCorrect,
            selectedKeyCount,
            totalKeyCount,
            selectedWrongCount,
            discoveredSet.size(),
            allCaseEvidence.size(),
            investigation.getSolvedPuzzles().size(),
            allCasePuzzles.size()
        );

        // 5. Persist Accusation
        Accusation accusation = new Accusation(
            investigation,
            accusedSuspect.getId(),
            request.getMotive().trim(),
            selectedEvidence,
            breakdown.getTotalScore(),
            isCulpritCorrect,
            isMotiveCorrect
        );
        accusationRepository.save(accusation);

        // 6. Complete Investigation
        investigation.setStatus(InvestigationStatus.COMPLETED);
        investigation.setCompletedAt(LocalDateTime.now());
        investigationRepository.save(investigation);

        return buildResultResponse(investigation, accusation, mc, accusedSuspect, breakdown, allCaseEvidence, allCasePuzzles, keyEvidenceList);
    }

    @Transactional(readOnly = true)
    public InvestigationResultResponse getResult(Long investigationId, String username) {
        Investigation investigation = investigationRepository.findById(investigationId)
            .orElseThrow(() -> new ResourceNotFoundException("Investigation not found: " + investigationId));

        if (!investigation.getUser().getUsername().equals(username)) {
            throw new AccessDeniedException("You do not have access to this investigation result.");
        }

        if (investigation.getStatus() != InvestigationStatus.COMPLETED) {
            throw new InvalidActionException("Investigation is still in progress. Submit an accusation to view results.");
        }

        Accusation accusation = accusationRepository.findByInvestigationId(investigationId)
            .orElseThrow(() -> new ResourceNotFoundException("Accusation record not found for investigation: " + investigationId));

        MysteryCase mc = investigation.getMysteryCase();
        Suspect accusedSuspect = suspectRepository.findById(accusation.getAccusedSuspectId())
            .orElse(null);

        List<Evidence> allCaseEvidence = evidenceRepository.findByMysteryCaseId(mc.getId());
        List<Puzzle> allCasePuzzles = puzzleRepository.findByMysteryCaseId(mc.getId());
        List<Evidence> keyEvidenceList = allCaseEvidence.stream()
            .filter(Evidence::isKeyEvidence)
            .collect(Collectors.toList());

        int selectedKeyCount = 0;
        int selectedWrongCount = 0;
        for (Evidence ev : accusation.getSupportingEvidence()) {
            if (ev.isKeyEvidence()) {
                selectedKeyCount++;
            } else {
                selectedWrongCount++;
            }
        }

        ScoreBreakdown breakdown = scoringService.calculateScore(
            accusation.isCulpritCorrect(),
            accusation.isMotiveCorrect(),
            selectedKeyCount,
            keyEvidenceList.size(),
            selectedWrongCount,
            investigation.getDiscoveredEvidence().size(),
            allCaseEvidence.size(),
            investigation.getSolvedPuzzles().size(),
            allCasePuzzles.size()
        );

        return buildResultResponse(investigation, accusation, mc, accusedSuspect, breakdown, allCaseEvidence, allCasePuzzles, keyEvidenceList);
    }

    @Transactional(readOnly = true)
    public List<InvestigationHistoryItem> getMyHistory(String username) {
        User user = userRepository.findByUsername(username)
            .orElseThrow(() -> new ResourceNotFoundException("User not found: " + username));

        List<Investigation> investigations = investigationRepository.findByUserIdOrderByStartedAtDesc(user.getId());
        List<InvestigationHistoryItem> history = new ArrayList<>();

        for (Investigation inv : investigations) {
            Integer score = null;
            Boolean isCulpritCorrect = null;

            if (inv.getStatus() == InvestigationStatus.COMPLETED) {
                Optional<Accusation> accOpt = accusationRepository.findByInvestigationId(inv.getId());
                if (accOpt.isPresent()) {
                    score = accOpt.get().getScore();
                    isCulpritCorrect = accOpt.get().isCulpritCorrect();
                }
            }

            history.add(new InvestigationHistoryItem(
                inv.getId(),
                inv.getMysteryCase().getId(),
                inv.getMysteryCase().getCaseNumber(),
                inv.getMysteryCase().getTitle(),
                inv.getMysteryCase().getDifficulty(),
                inv.getStatus(),
                score,
                isCulpritCorrect,
                inv.getStartedAt(),
                inv.getCompletedAt()
            ));
        }

        return history;
    }

    private InvestigationResultResponse buildResultResponse(
        Investigation investigation,
        Accusation accusation,
        MysteryCase mc,
        Suspect accusedSuspect,
        ScoreBreakdown breakdown,
        List<Evidence> allCaseEvidence,
        List<Puzzle> allCasePuzzles,
        List<Evidence> keyEvidenceList
    ) {
        Suspect realCulprit = suspectRepository.findById(mc.getCulpritSuspectId()).orElse(null);

        int totalTrackable = allCaseEvidence.size() + allCasePuzzles.size();
        int completedTrackable = investigation.getDiscoveredEvidence().size() + investigation.getSolvedPuzzles().size();
        int completionPercentage = totalTrackable > 0
            ? Math.min(100, Math.round((completedTrackable * 100.0f) / totalTrackable))
            : 0;

        List<String> keyTitles = keyEvidenceList.stream()
            .map(Evidence::getTitle)
            .collect(Collectors.toList());

        String solutionExplanation =
            "Hamza Raza, the laboratory assistant, took advantage of his after-hours privileges to enter Lab 3 at 21:47 PM. " +
            "He extracted Ayesha's encrypted prototype on a USB drive and sped away at 21:58 PM to meet TechNova representative 'R.' " +
            "at the campus café for a $15,000 corporate espionage payout.";

        return new InvestigationResultResponse(
            investigation.getId(),
            mc.getId(),
            mc.getCaseNumber(),
            mc.getTitle(),
            accusation.getAccusedSuspectId(),
            (accusedSuspect != null) ? accusedSuspect.getName() : "Unknown",
            accusation.getMotive(),
            accusation.isCulpritCorrect(),
            accusation.isMotiveCorrect(),
            accusation.getScore(),
            breakdown,
            investigation.getDiscoveredEvidence().size(),
            allCaseEvidence.size(),
            investigation.getSolvedPuzzles().size(),
            allCasePuzzles.size(),
            completionPercentage,
            (realCulprit != null) ? realCulprit.getName() : "Hamza Raza",
            (realCulprit != null) ? realCulprit.getOccupation() : "Lab Assistant",
            mc.getCorrectMotive(),
            solutionExplanation,
            keyTitles,
            accusation.getSubmittedAt()
        );
    }
}
