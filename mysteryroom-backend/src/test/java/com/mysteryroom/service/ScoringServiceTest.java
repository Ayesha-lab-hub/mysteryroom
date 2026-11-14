package com.mysteryroom.service;

import com.mysteryroom.dto.ScoreBreakdown;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

@DisplayName("ScoringService Unit Tests")
class ScoringServiceTest {

    private ScoringService scoringService;

    @BeforeEach
    void setUp() {
        scoringService = new ScoringService();
    }

    @Test
    @DisplayName("Should award 100 points for a flawless investigation")
    void testFlawlessInvestigationScore() {
        // 4/4 key evidence, 0 wrong, 8/8 discovered, 2/2 puzzles solved
        ScoreBreakdown breakdown = scoringService.calculateScore(
            true,  // isCulpritCorrect
            true,  // isMotiveCorrect
            4,     // selectedKeyEvidenceCount
            4,     // totalKeyEvidenceCount
            0,     // selectedWrongEvidenceCount
            8,     // discoveredEvidenceCount
            8,     // totalEvidenceCount
            2,     // solvedPuzzleCount
            2      // totalPuzzleCount
        );

        assertEquals(40, breakdown.getCulpritScore(), "Culprit score should be 40");
        assertEquals(20, breakdown.getMotiveScore(), "Motive score should be 20");
        assertEquals(20, breakdown.getSupportingEvidenceScore(), "Supporting evidence score should be 20");
        assertEquals(10, breakdown.getEvidenceDiscoveryScore(), "Evidence discovery score should be 10");
        assertEquals(10, breakdown.getPuzzleScore(), "Puzzle score should be 10");
        assertEquals(100, breakdown.getTotalScore(), "Total score should be 100");
    }

    @Test
    @DisplayName("Should subtract 2 points for each irrelevant evidence item down to a floor of 0")
    void testPenaltyForWrongSupportingEvidence() {
        // 2/4 key items = 10 base. 3 wrong items = 3 * 2 = 6 penalty. Result = 4.
        ScoreBreakdown breakdown = scoringService.calculateScore(
            true,
            false, // Motive incorrect
            2,
            4,
            3,     // 3 wrong evidence items
            6,
            8,
            1,
            2
        );

        assertEquals(40, breakdown.getCulpritScore());
        assertEquals(0, breakdown.getMotiveScore());
        assertEquals(4, breakdown.getSupportingEvidenceScore(), "10 base - 6 penalty = 4 points");
        assertEquals(8, breakdown.getEvidenceDiscoveryScore(), "6/8 proportion * 10 = 8 points");
        assertEquals(5, breakdown.getPuzzleScore(), "1/2 proportion * 10 = 5 points");
        assertEquals(57, breakdown.getTotalScore());
    }

    @Test
    @DisplayName("Supporting evidence score should never drop below zero even with excessive penalties")
    void testSupportingEvidenceScoreFloorAtZero() {
        // 1/4 key items = 5 base. 6 wrong items = 12 penalty. Should be 0, not negative.
        ScoreBreakdown breakdown = scoringService.calculateScore(
            false,
            false,
            1,
            4,
            6,
            4,
            8,
            0,
            2
        );

        assertEquals(0, breakdown.getCulpritScore());
        assertEquals(0, breakdown.getMotiveScore());
        assertEquals(0, breakdown.getSupportingEvidenceScore(), "Should not drop below zero");
        assertEquals(5, breakdown.getEvidenceDiscoveryScore());
        assertEquals(0, breakdown.getPuzzleScore());
        assertEquals(5, breakdown.getTotalScore());
    }

    @Test
    @DisplayName("Should return 0 for completely failed accusation")
    void testCompletelyFailedAccusation() {
        ScoreBreakdown breakdown = scoringService.calculateScore(
            false,
            false,
            0,
            4,
            4,
            0,
            8,
            0,
            2
        );

        assertEquals(0, breakdown.getTotalScore(), "Zero score when all components fail");
    }
}
