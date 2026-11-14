package com.mysteryroom.controller;

import com.mysteryroom.dto.CaseDetailResponse;
import com.mysteryroom.dto.CaseSummaryResponse;
import com.mysteryroom.service.CaseService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cases")
public class CaseController {

    private final CaseService caseService;

    public CaseController(CaseService caseService) {
        this.caseService = caseService;
    }

    @GetMapping
    public ResponseEntity<List<CaseSummaryResponse>> getAllCases(@AuthenticationPrincipal UserDetails userDetails) {
        List<CaseSummaryResponse> cases = caseService.getAllCases(userDetails.getUsername());
        return ResponseEntity.ok(cases);
    }

    @GetMapping("/{id}")
    public ResponseEntity<CaseDetailResponse> getCaseDetails(
        @PathVariable Long id,
        @AuthenticationPrincipal UserDetails userDetails
    ) {
        CaseDetailResponse caseDetail = caseService.getCaseDetails(id, userDetails.getUsername());
        return ResponseEntity.ok(caseDetail);
    }
}
