package com.mysteryroom.controller;

import com.mysteryroom.dto.*;
import com.mysteryroom.service.AccusationService;
import com.mysteryroom.service.InvestigationService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/investigations")
public class InvestigationController {

    private final InvestigationService investigationService;
    private final AccusationService accusationService;

    public InvestigationController(InvestigationService investigationService, AccusationService accusationService) {
        this.investigationService = investigationService;
        this.accusationService = accusationService;
    }

    @PostMapping("/start/{caseId}")
    public ResponseEntity<InvestigationDashboardResponse> startOrResumeInvestigation(
        @PathVariable Long caseId,
        @AuthenticationPrincipal UserDetails userDetails
    ) {
        InvestigationDashboardResponse response = investigationService.startOrResumeInvestigation(caseId, userDetails.getUsername());
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{id}")
    public ResponseEntity<InvestigationDashboardResponse> getDashboard(
        @PathVariable Long id,
        @AuthenticationPrincipal UserDetails userDetails
    ) {
        InvestigationDashboardResponse response = investigationService.getDashboard(id, userDetails.getUsername());
        return ResponseEntity.ok(response);
    }

    @GetMapping("/my")
    public ResponseEntity<List<InvestigationHistoryItem>> getMyHistory(
        @AuthenticationPrincipal UserDetails userDetails
    ) {
        List<InvestigationHistoryItem> history = accusationService.getMyHistory(userDetails.getUsername());
        return ResponseEntity.ok(history);
    }

    @PostMapping("/{id}/locations/{locationId}/investigate")
    public ResponseEntity<InvestigateLocationResponse> investigateLocation(
        @PathVariable Long id,
        @PathVariable Long locationId,
        @AuthenticationPrincipal UserDetails userDetails
    ) {
        InvestigateLocationResponse response = investigationService.investigateLocation(id, locationId, userDetails.getUsername());
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{id}/evidence")
    public ResponseEntity<List<EvidenceResponse>> getDiscoveredEvidence(
        @PathVariable Long id,
        @AuthenticationPrincipal UserDetails userDetails
    ) {
        List<EvidenceResponse> evidence = investigationService.getDiscoveredEvidence(id, userDetails.getUsername());
        return ResponseEntity.ok(evidence);
    }

    @PostMapping("/{id}/puzzles/{puzzleId}/solve")
    public ResponseEntity<SolvePuzzleResponse> solvePuzzle(
        @PathVariable Long id,
        @PathVariable Long puzzleId,
        @Valid @RequestBody SolvePuzzleRequest request,
        @AuthenticationPrincipal UserDetails userDetails
    ) {
        SolvePuzzleResponse response = investigationService.solvePuzzle(id, puzzleId, request.getAnswer(), userDetails.getUsername());
        return ResponseEntity.ok(response);
    }

    @PostMapping("/{id}/accuse")
    public ResponseEntity<InvestigationResultResponse> submitAccusation(
        @PathVariable Long id,
        @Valid @RequestBody AccusationRequest request,
        @AuthenticationPrincipal UserDetails userDetails
    ) {
        InvestigationResultResponse response = accusationService.submitAccusation(id, request, userDetails.getUsername());
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{id}/result")
    public ResponseEntity<InvestigationResultResponse> getResult(
        @PathVariable Long id,
        @AuthenticationPrincipal UserDetails userDetails
    ) {
        InvestigationResultResponse response = accusationService.getResult(id, userDetails.getUsername());
        return ResponseEntity.ok(response);
    }
}
