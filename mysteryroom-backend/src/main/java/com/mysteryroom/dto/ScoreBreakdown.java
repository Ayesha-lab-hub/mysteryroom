package com.mysteryroom.dto;

public class ScoreBreakdown {
    private int culpritScore;          // max 40
    private int motiveScore;           // max 20
    private int supportingEvidenceScore; // max 20
    private int evidenceDiscoveryScore;// max 10
    private int puzzleScore;           // max 10
    private int totalScore;            // max 100

    public ScoreBreakdown() {
    }

    public ScoreBreakdown(int culpritScore, int motiveScore, int supportingEvidenceScore,
                          int evidenceDiscoveryScore, int puzzleScore, int totalScore) {
        this.culpritScore = culpritScore;
        this.motiveScore = motiveScore;
        this.supportingEvidenceScore = supportingEvidenceScore;
        this.evidenceDiscoveryScore = evidenceDiscoveryScore;
        this.puzzleScore = puzzleScore;
        this.totalScore = totalScore;
    }

    public int getCulpritScore() {
        return culpritScore;
    }

    public void setCulpritScore(int culpritScore) {
        this.culpritScore = culpritScore;
    }

    public int getMotiveScore() {
        return motiveScore;
    }

    public void setMotiveScore(int motiveScore) {
        this.motiveScore = motiveScore;
    }

    public int getSupportingEvidenceScore() {
        return supportingEvidenceScore;
    }

    public void setSupportingEvidenceScore(int supportingEvidenceScore) {
        this.supportingEvidenceScore = supportingEvidenceScore;
    }

    public int getEvidenceDiscoveryScore() {
        return evidenceDiscoveryScore;
    }

    public void setEvidenceDiscoveryScore(int evidenceDiscoveryScore) {
        this.evidenceDiscoveryScore = evidenceDiscoveryScore;
    }

    public int getPuzzleScore() {
        return puzzleScore;
    }

    public void setPuzzleScore(int puzzleScore) {
        this.puzzleScore = puzzleScore;
    }

    public int getTotalScore() {
        return totalScore;
    }

    public void setTotalScore(int totalScore) {
        this.totalScore = totalScore;
    }
}
