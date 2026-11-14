package com.mysteryroom.dto;

import java.util.List;

public class SolvePuzzleResponse {
    private boolean correct;
    private String message;
    private List<EvidenceResponse> unlockedEvidence;

    public SolvePuzzleResponse() {
    }

    public SolvePuzzleResponse(boolean correct, String message, List<EvidenceResponse> unlockedEvidence) {
        this.correct = correct;
        this.message = message;
        this.unlockedEvidence = unlockedEvidence;
    }

    public boolean isCorrect() {
        return correct;
    }

    public void setCorrect(boolean correct) {
        this.correct = correct;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public List<EvidenceResponse> getUnlockedEvidence() {
        return unlockedEvidence;
    }

    public void setUnlockedEvidence(List<EvidenceResponse> unlockedEvidence) {
        this.unlockedEvidence = unlockedEvidence;
    }
}
