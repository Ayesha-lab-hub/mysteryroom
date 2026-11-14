package com.mysteryroom.service;

import com.mysteryroom.dto.*;
import com.mysteryroom.entity.*;
import com.mysteryroom.exception.ResourceNotFoundException;
import com.mysteryroom.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

/**
 * Service managing Mystery Cases, Suspect profiles, and Locations.
 */
@Service
public class CaseService {

    private final MysteryCaseRepository caseRepository;
    private final SuspectRepository suspectRepository;
    private final LocationRepository locationRepository;
    private final UserRepository userRepository;
    private final InvestigationRepository investigationRepository;

    public CaseService(MysteryCaseRepository caseRepository,
                       SuspectRepository suspectRepository,
                       LocationRepository locationRepository,
                       UserRepository userRepository,
                       InvestigationRepository investigationRepository) {
        this.caseRepository = caseRepository;
        this.suspectRepository = suspectRepository;
        this.locationRepository = locationRepository;
        this.userRepository = userRepository;
        this.investigationRepository = investigationRepository;
    }

    @Transactional(readOnly = true)
    public List<CaseSummaryResponse> getAllCases(String username) {
        User user = userRepository.findByUsername(username)
            .orElseThrow(() -> new ResourceNotFoundException("User not found: " + username));

        List<MysteryCase> cases = caseRepository.findAll();
        List<CaseSummaryResponse> summaries = new ArrayList<>();

        for (MysteryCase mc : cases) {
            List<Investigation> userInvs = investigationRepository.findByUserIdAndMysteryCaseId(user.getId(), mc.getId());

            String status = "NOT_STARTED";
            Long activeId = null;
            Long latestId = null;

            if (!userInvs.isEmpty()) {
                // Check if any is IN_PROGRESS
                Optional<Investigation> inProgress = userInvs.stream()
                    .filter(inv -> inv.getStatus() == InvestigationStatus.IN_PROGRESS)
                    .findFirst();

                if (inProgress.isPresent()) {
                    status = "IN_PROGRESS";
                    activeId = inProgress.get().getId();
                } else {
                    status = "COMPLETED";
                }
                latestId = userInvs.get(userInvs.size() - 1).getId();
            }

            summaries.add(new CaseSummaryResponse(
                mc.getId(),
                mc.getCaseNumber(),
                mc.getTitle(),
                mc.getDescription(),
                mc.getDifficulty(),
                status,
                activeId,
                latestId
            ));
        }

        return summaries;
    }

    @Transactional(readOnly = true)
    public CaseDetailResponse getCaseDetails(Long caseId, String username) {
        MysteryCase mc = caseRepository.findById(caseId)
            .orElseThrow(() -> new ResourceNotFoundException("Mystery case not found with id: " + caseId));

        User user = userRepository.findByUsername(username)
            .orElseThrow(() -> new ResourceNotFoundException("User not found: " + username));

        List<Investigation> userInvs = investigationRepository.findByUserIdAndMysteryCaseId(user.getId(), mc.getId());
        String status = "NOT_STARTED";
        Long activeId = null;

        if (!userInvs.isEmpty()) {
            Optional<Investigation> inProgress = userInvs.stream()
                .filter(inv -> inv.getStatus() == InvestigationStatus.IN_PROGRESS)
                .findFirst();
            if (inProgress.isPresent()) {
                status = "IN_PROGRESS";
                activeId = inProgress.get().getId();
            } else {
                status = "COMPLETED";
            }
        }

        List<SuspectResponse> suspectResponses = suspectRepository.findByMysteryCaseId(mc.getId()).stream()
            .map(s -> new SuspectResponse(
                s.getId(),
                s.getName(),
                s.getOccupation(),
                s.getRelationshipToVictim(),
                s.getStatement(),
                s.getAlibi()
            ))
            .collect(Collectors.toList());

        List<LocationResponse> locationResponses = locationRepository.findByMysteryCaseId(mc.getId()).stream()
            .map(l -> new LocationResponse(
                l.getId(),
                l.getName(),
                l.getDescription(),
                false
            ))
            .collect(Collectors.toList());

        return new CaseDetailResponse(
            mc.getId(),
            mc.getCaseNumber(),
            mc.getTitle(),
            mc.getDescription(),
            mc.getDifficulty(),
            suspectResponses,
            locationResponses,
            status,
            activeId
        );
    }
}
