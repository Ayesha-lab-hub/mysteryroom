package com.mysteryroom.service;

import com.mysteryroom.dto.ScoreBreakdown;
import org.springframework.stereotype.Service;

/**
 * Dedicated scoring engine for calculating case investigation outcomes.
 * Designed as a pure service with zero database side-effects for effortless unit testing.
 */
@Service
public class ScoringService {

    public static final int MAX_CULPRIT_POINTS = 40;
    public static final int MAX_MOTIVE_POINTS = 20;
    public static final int MAX_SUPPORTING_EVIDENCE_POINTS = 20;
    public static final int MAX_DISCOVERY_POINTS = 10;
    public static final int MAX_PUZZLE_POINTS = 10;
    public static final int PENALTY_PER_WRONG_EVIDENCE = 2;

    /**
     * Calculates the complete 100-point score breakdown.
     *
     * @param isCulpritCorrect          whether player accused the true culprit
     * @param isMotiveCorrect           whether player selected the true motive
     * @param selectedKeyEvidenceCount  how many key evidence items were selected
     * @param totalKeyEvidenceCount     total key evidence items existing in the case
     * @param selectedWrongEvidenceCount non-key/incorrect evidence items selected
     * @param discoveredEvidenceCount   number of evidence items discovered by the player
     * @param totalEvidenceCount        total evidence items in the case
     * @param solvedPuzzleCount         number of puzzles solved by the player
     * @param totalPuzzleCount          total puzzles in the case
     * @return ScoreBreakdown with individual module points and total score
     */
    public ScoreBreakdown calculateScore(
        boolean isCulpritCorrect,
        boolean isMotiveCorrect,
        int selectedKeyEvidenceCount,
        int totalKeyEvidenceCount,
        int selectedWrongEvidenceCount,
        int discoveredEvidenceCount,
        int totalEvidenceCount,
        int solvedPuzzleCount,
        int totalPuzzleCount
    ) {
        // 1. Culprit (40 points)
        int culpritScore = isCulpritCorrect ? MAX_CULPRIT_POINTS : 0;

        // 2. Motive (20 points)
        int motiveScore = isMotiveCorrect ? MAX_MOTIVE_POINTS : 0;

        // 3. Supporting Evidence (up to 20 points, proportional to key evidence selected, -2 per wrong item, min 0)
        int supportingEvidenceScore = 0;
        if (totalKeyEvidenceCount > 0) {
            double proportion = Math.min(1.0, (double) selectedKeyEvidenceCount / totalKeyEvidenceCount);
            int base = (int) Math.round(proportion * MAX_SUPPORTING_EVIDENCE_POINTS);
            int penalty = selectedWrongEvidenceCount * PENALTY_PER_WRONG_EVIDENCE;
            supportingEvidenceScore = Math.max(0, Math.min(MAX_SUPPORTING_EVIDENCE_POINTS, base - penalty));
        }

        // 4. Evidence Discovered (up to 10 points)
        int evidenceDiscoveryScore = 0;
        if (totalEvidenceCount > 0) {
            double proportion = Math.min(1.0, (double) discoveredEvidenceCount / totalEvidenceCount);
            evidenceDiscoveryScore = Math.min(MAX_DISCOVERY_POINTS, (int) Math.round(proportion * MAX_DISCOVERY_POINTS));
        }

        // 5. Puzzles Solved (up to 10 points)
        int puzzleScore = 0;
        if (totalPuzzleCount > 0) {
            double proportion = Math.min(1.0, (double) solvedPuzzleCount / totalPuzzleCount);
            puzzleScore = Math.min(MAX_PUZZLE_POINTS, (int) Math.round(proportion * MAX_PUZZLE_POINTS));
        }

        int totalScore = culpritScore + motiveScore + supportingEvidenceScore + evidenceDiscoveryScore + puzzleScore;

        return new ScoreBreakdown(
            culpritScore,
            motiveScore,
            supportingEvidenceScore,
            evidenceDiscoveryScore,
            puzzleScore,
            Math.min(100, Math.max(0, totalScore))
        );
    }
}
