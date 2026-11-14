package com.mysteryroom.service;

import com.mysteryroom.dto.*;
import com.mysteryroom.entity.*;
import com.mysteryroom.exception.InvalidActionException;
import com.mysteryroom.exception.ResourceNotFoundException;
import com.mysteryroom.repository.*;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.stream.Collectors;

/**
 * Service managing investigation progress, location visits, evidence gathering, and puzzle solving.
 */
@Service
public class InvestigationService {

    private final InvestigationRepository investigationRepository;
    private final MysteryCaseRepository caseRepository;
    private final LocationRepository locationRepository;
    private final EvidenceRepository evidenceRepository;
    private final PuzzleRepository puzzleRepository;
    private final SuspectRepository suspectRepository;
    private final UserRepository userRepository;

    public InvestigationService(InvestigationRepository investigationRepository,
                                MysteryCaseRepository caseRepository,
                                LocationRepository locationRepository,
                                EvidenceRepository evidenceRepository,
                                PuzzleRepository puzzleRepository,
                                SuspectRepository suspectRepository,
                                UserRepository userRepository) {
        this.investigationRepository = investigationRepository;
        this.caseRepository = caseRepository;
        this.locationRepository = locationRepository;
        this.evidenceRepository = evidenceRepository;
        this.puzzleRepository = puzzleRepository;
        this.suspectRepository = suspectRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public InvestigationDashboardResponse startOrResumeInvestigation(Long caseId, String username) {
        User user = getUserByUsername(username);
        MysteryCase mysteryCase = caseRepository.findById(caseId)
            .orElseThrow(() -> new ResourceNotFoundException("Mystery case not found: " + caseId));

        Optional<Investigation> inProgress = investigationRepository
            .findByUserIdAndMysteryCaseIdAndStatus(user.getId(), caseId, InvestigationStatus.IN_PROGRESS);

        Investigation investigation;
        if (inProgress.isPresent()) {
            investigation = inProgress.get();
        } else {
            investigation = new Investigation(user, mysteryCase);
            investigation = investigationRepository.save(investigation);
        }

        return getDashboard(investigation.getId(), username);
    }

    @Transactional(readOnly = true)
    public InvestigationDashboardResponse getDashboard(Long investigationId, String username) {
        Investigation investigation = getInvestigationAndValidateOwner(investigationId, username);
        MysteryCase mc = investigation.getMysteryCase();

        List<Evidence> allCaseEvidence = evidenceRepository.findByMysteryCaseId(mc.getId());
        List<Puzzle> allCasePuzzles = puzzleRepository.findByMysteryCaseId(mc.getId());
        List<Location> allCaseLocations = locationRepository.findByMysteryCaseId(mc.getId());
        List<Suspect> allCaseSuspects = suspectRepository.findByMysteryCaseId(mc.getId());

        int totalTrackable = allCaseEvidence.size() + allCasePuzzles.size();
        int completedTrackable = investigation.getDiscoveredEvidence().size() + investigation.getSolvedPuzzles().size();
        int progressPercentage = totalTrackable > 0
            ? Math.min(100, Math.round((completedTrackable * 100.0f) / totalTrackable))
            : 0;

        List<SuspectResponse> suspectResponses = allCaseSuspects.stream()
            .map(s -> new SuspectResponse(s.getId(), s.getName(), s.getOccupation(),
                s.getRelationshipToVictim(), s.getStatement(), s.getAlibi()))
            .collect(Collectors.toList());

        Set<Long> visitedIds = investigation.getVisitedLocationIds();
        List<LocationResponse> locationResponses = allCaseLocations.stream()
            .map(l -> new LocationResponse(l.getId(), l.getName(), l.getDescription(), visitedIds.contains(l.getId())))
            .collect(Collectors.toList());

        List<EvidenceResponse> discoveredResponses = investigation.getDiscoveredEvidence().stream()
            .map(this::mapToEvidenceResponse)
            .sorted(Comparator.comparing(EvidenceResponse::getId))
            .collect(Collectors.toList());

        Set<Long> solvedPuzzleIds = investigation.getSolvedPuzzles().stream()
            .map(Puzzle::getId)
            .collect(Collectors.toSet());

        List<PuzzleResponse> puzzleResponses = allCasePuzzles.stream()
            .map(p -> {
                boolean solved = solvedPuzzleIds.contains(p.getId());
                String unlockedTitle = null;
                if (solved) {
                    unlockedTitle = allCaseEvidence.stream()
                        .filter(e -> e.getLockedByPuzzle() != null && e.getLockedByPuzzle().getId().equals(p.getId()))
                        .map(Evidence::getTitle)
                        .findFirst()
                        .orElse(null);
                }
                return new PuzzleResponse(p.getId(), p.getTitle(), p.getType(), p.getQuestion(), p.getHint(), solved, unlockedTitle);
            })
            .collect(Collectors.toList());

        return new InvestigationDashboardResponse(
            investigation.getId(),
            mc.getId(),
            mc.getCaseNumber(),
            mc.getTitle(),
            mc.getDescription(),
            mc.getDifficulty(),
            investigation.getStatus(),
            investigation.getStartedAt(),
            investigation.getCompletedAt(),
            progressPercentage,
            allCaseEvidence.size(),
            investigation.getDiscoveredEvidence().size(),
            allCasePuzzles.size(),
            investigation.getSolvedPuzzles().size(),
            suspectResponses,
            locationResponses,
            discoveredResponses,
            puzzleResponses
        );
    }

    @Transactional
    public InvestigateLocationResponse investigateLocation(Long investigationId, Long locationId, String username) {
        Investigation investigation = getInvestigationAndValidateOwner(investigationId, username);
        if (investigation.getStatus() == InvestigationStatus.COMPLETED) {
            throw new InvalidActionException("Cannot investigate locations on an already completed case.");
        }

        Location location = locationRepository.findById(locationId)
            .orElseThrow(() -> new ResourceNotFoundException("Location not found: " + locationId));

        if (!location.getMysteryCase().getId().equals(investigation.getMysteryCase().getId())) {
            throw new InvalidActionException("Location does not belong to this mystery case.");
        }

        // Mark location as visited
        investigation.getVisitedLocationIds().add(locationId);

        // Find unlocked evidence in this location (evidence where lockedByPuzzle is null)
        List<Evidence> locationEvidence = evidenceRepository.findByLocationId(locationId);
        List<EvidenceResponse> newlyDiscovered = new ArrayList<>();

        for (Evidence ev : locationEvidence) {
            // Puzzle-locked evidence stays hidden until puzzle is solved!
            if (ev.getLockedByPuzzle() == null) {
                if (!investigation.getDiscoveredEvidence().contains(ev)) {
                    investigation.getDiscoveredEvidence().add(ev);
                    newlyDiscovered.add(mapToEvidenceResponse(ev));
                }
            }
        }

        investigationRepository.save(investigation);

        String message = newlyDiscovered.isEmpty()
            ? "No new clues found here. You have already surveyed this location thoroughly."
            : "Search complete! You uncovered " + newlyDiscovered.size() + " new piece(s) of evidence.";

        return new InvestigateLocationResponse(location.getId(), location.getName(), newlyDiscovered, message);
    }

    @Transactional(readOnly = true)
    public List<EvidenceResponse> getDiscoveredEvidence(Long investigationId, String username) {
        Investigation investigation = getInvestigationAndValidateOwner(investigationId, username);
        return investigation.getDiscoveredEvidence().stream()
            .map(this::mapToEvidenceResponse)
            .sorted(Comparator.comparing(EvidenceResponse::getId))
            .collect(Collectors.toList());
    }

    @Transactional
    public SolvePuzzleResponse solvePuzzle(Long investigationId, Long puzzleId, String answer, String username) {
        Investigation investigation = getInvestigationAndValidateOwner(investigationId, username);
        if (investigation.getStatus() == InvestigationStatus.COMPLETED) {
            throw new InvalidActionException("Cannot solve puzzles on an already completed case.");
        }

        Puzzle puzzle = puzzleRepository.findById(puzzleId)
            .orElseThrow(() -> new ResourceNotFoundException("Puzzle not found: " + puzzleId));

        if (!puzzle.getMysteryCase().getId().equals(investigation.getMysteryCase().getId())) {
            throw new InvalidActionException("Puzzle does not belong to this mystery case.");
        }

        boolean alreadySolved = investigation.getSolvedPuzzles().stream()
            .anyMatch(p -> p.getId().equals(puzzleId));
        if (alreadySolved) {
            throw new InvalidActionException("This puzzle has already been solved!");
        }

        String cleanedAnswer = (answer != null) ? answer.trim().toLowerCase() : "";
        if (!cleanedAnswer.equals(puzzle.getAnswer().toLowerCase())) {
            return new SolvePuzzleResponse(false, "Incorrect answer. Check your evidence clues and try again!", Collections.emptyList());
        }

        // Puzzle solved!
        investigation.getSolvedPuzzles().add(puzzle);

        // Unlock linked evidence
        List<Evidence> lockedItems = evidenceRepository.findByLockedByPuzzleId(puzzleId);
        List<EvidenceResponse> unlockedResponses = new ArrayList<>();

        for (Evidence ev : lockedItems) {
            investigation.getDiscoveredEvidence().add(ev);
            unlockedResponses.add(mapToEvidenceResponse(ev));
        }

        investigationRepository.save(investigation);

        return new SolvePuzzleResponse(
            true,
            "Puzzle cracked! You successfully unlocked " + unlockedResponses.size() + " piece(s) of hidden evidence.",
            unlockedResponses
        );
    }

    public Investigation getInvestigationAndValidateOwner(Long investigationId, String username) {
        Investigation investigation = investigationRepository.findById(investigationId)
            .orElseThrow(() -> new ResourceNotFoundException("Investigation not found: " + investigationId));

        if (!investigation.getUser().getUsername().equals(username)) {
            throw new AccessDeniedException("You do not have access to this investigation.");
        }

        return investigation;
    }

    private User getUserByUsername(String username) {
        return userRepository.findByUsername(username)
            .orElseThrow(() -> new ResourceNotFoundException("User not found: " + username));
    }

    private EvidenceResponse mapToEvidenceResponse(Evidence evidence) {
        Long locationId = (evidence.getLocation() != null) ? evidence.getLocation().getId() : null;
        String locationName = (evidence.getLocation() != null) ? evidence.getLocation().getName() : "Unknown / Classified";
        return new EvidenceResponse(
            evidence.getId(),
            evidence.getTitle(),
            evidence.getType(),
            evidence.getContent(),
            locationId,
            locationName
        );
    }
}
