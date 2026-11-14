package com.mysteryroom.dto;

import java.time.LocalDateTime;
import java.util.List;

public class InvestigationResultResponse {
    private Long investigationId;
    private Long caseId;
    private String caseNumber;
    private String caseTitle;

    private Long accusedSuspectId;
    private String accusedSuspectName;
    private String accusedMotive;

    private boolean isCulpritCorrect;
    private boolean isMotiveCorrect;
    private int totalScore;
    private ScoreBreakdown scoreBreakdown;

    private int evidenceDiscoveredCount;
    private int totalEvidenceCount;
    private int puzzlesSolvedCount;
    private int totalPuzzleCount;
    private int completionPercentage;

    private String realCulpritName;
    private String realCulpritOccupation;
    private String realMotive;
    private String realSolutionExplanation;
    private List<String> keyEvidenceTitles;

    private LocalDateTime submittedAt;

    public InvestigationResultResponse() {
    }

    public InvestigationResultResponse(Long investigationId, Long caseId, String caseNumber, String caseTitle,
                                       Long accusedSuspectId, String accusedSuspectName, String accusedMotive,
                                       boolean isCulpritCorrect, boolean isMotiveCorrect, int totalScore,
                                       ScoreBreakdown scoreBreakdown, int evidenceDiscoveredCount, int totalEvidenceCount,
                                       int puzzlesSolvedCount, int totalPuzzleCount, int completionPercentage,
                                       String realCulpritName, String realCulpritOccupation, String realMotive,
                                       String realSolutionExplanation, List<String> keyEvidenceTitles,
                                       LocalDateTime submittedAt) {
        this.investigationId = investigationId;
        this.caseId = caseId;
        this.caseNumber = caseNumber;
        this.caseTitle = caseTitle;
        this.accusedSuspectId = accusedSuspectId;
        this.accusedSuspectName = accusedSuspectName;
        this.accusedMotive = accusedMotive;
        this.isCulpritCorrect = isCulpritCorrect;
        this.isMotiveCorrect = isMotiveCorrect;
        this.totalScore = totalScore;
        this.scoreBreakdown = scoreBreakdown;
        this.evidenceDiscoveredCount = evidenceDiscoveredCount;
        this.totalEvidenceCount = totalEvidenceCount;
        this.puzzlesSolvedCount = puzzlesSolvedCount;
        this.totalPuzzleCount = totalPuzzleCount;
        this.completionPercentage = completionPercentage;
        this.realCulpritName = realCulpritName;
        this.realCulpritOccupation = realCulpritOccupation;
        this.realMotive = realMotive;
        this.realSolutionExplanation = realSolutionExplanation;
        this.keyEvidenceTitles = keyEvidenceTitles;
        this.submittedAt = submittedAt;
    }

    public Long getInvestigationId() {
        return investigationId;
    }

    public void setInvestigationId(Long investigationId) {
        this.investigationId = investigationId;
    }

    public Long getCaseId() {
        return caseId;
    }

    public void setCaseId(Long caseId) {
        this.caseId = caseId;
    }

    public String getCaseNumber() {
        return caseNumber;
    }

    public void setCaseNumber(String caseNumber) {
        this.caseNumber = caseNumber;
    }

    public String getCaseTitle() {
        return caseTitle;
    }

    public void setCaseTitle(String caseTitle) {
        this.caseTitle = caseTitle;
    }

    public Long getAccusedSuspectId() {
        return accusedSuspectId;
    }

    public void setAccusedSuspectId(Long accusedSuspectId) {
        this.accusedSuspectId = accusedSuspectId;
    }

    public String getAccusedSuspectName() {
        return accusedSuspectName;
    }

    public void setAccusedSuspectName(String accusedSuspectName) {
        this.accusedSuspectName = accusedSuspectName;
    }

    public String getAccusedMotive() {
        return accusedMotive;
    }

    public void setAccusedMotive(String accusedMotive) {
        this.accusedMotive = accusedMotive;
    }

    public boolean isCulpritCorrect() {
        return isCulpritCorrect;
    }

    public void setCulpritCorrect(boolean culpritCorrect) {
        isCulpritCorrect = culpritCorrect;
    }

    public boolean isMotiveCorrect() {
        return isMotiveCorrect;
    }

    public void setMotiveCorrect(boolean motiveCorrect) {
        isMotiveCorrect = motiveCorrect;
    }

    public int getTotalScore() {
        return totalScore;
    }

    public void setTotalScore(int totalScore) {
        this.totalScore = totalScore;
    }

    public ScoreBreakdown getScoreBreakdown() {
        return scoreBreakdown;
    }

    public void setScoreBreakdown(ScoreBreakdown scoreBreakdown) {
        this.scoreBreakdown = scoreBreakdown;
    }

    public int getEvidenceDiscoveredCount() {
        return evidenceDiscoveredCount;
    }

    public void setEvidenceDiscoveredCount(int evidenceDiscoveredCount) {
        this.evidenceDiscoveredCount = evidenceDiscoveredCount;
    }

    public int getTotalEvidenceCount() {
        return totalEvidenceCount;
    }

    public void setTotalEvidenceCount(int totalEvidenceCount) {
        this.totalEvidenceCount = totalEvidenceCount;
    }

    public int getPuzzlesSolvedCount() {
        return puzzlesSolvedCount;
    }

    public void setPuzzlesSolvedCount(int puzzlesSolvedCount) {
        this.puzzlesSolvedCount = puzzlesSolvedCount;
    }

    public int getTotalPuzzleCount() {
        return totalPuzzleCount;
    }

    public void setTotalPuzzleCount(int totalPuzzleCount) {
        this.totalPuzzleCount = totalPuzzleCount;
    }

    public int getCompletionPercentage() {
        return completionPercentage;
    }

    public void setCompletionPercentage(int completionPercentage) {
        this.completionPercentage = completionPercentage;
    }

    public String getRealCulpritName() {
        return realCulpritName;
    }

    public void setRealCulpritName(String realCulpritName) {
        this.realCulpritName = realCulpritName;
    }

    public String getRealCulpritOccupation() {
        return realCulpritOccupation;
    }

    public void setRealCulpritOccupation(String realCulpritOccupation) {
        this.realCulpritOccupation = realCulpritOccupation;
    }

    public String getRealMotive() {
        return realMotive;
    }

    public void setRealMotive(String realMotive) {
        this.realMotive = realMotive;
    }

    public String getRealSolutionExplanation() {
        return realSolutionExplanation;
    }

    public void setRealSolutionExplanation(String realSolutionExplanation) {
        this.realSolutionExplanation = realSolutionExplanation;
    }

    public List<String> getKeyEvidenceTitles() {
        return keyEvidenceTitles;
    }

    public void setKeyEvidenceTitles(List<String> keyEvidenceTitles) {
        this.keyEvidenceTitles = keyEvidenceTitles;
    }

    public LocalDateTime getSubmittedAt() {
        return submittedAt;
    }

    public void setSubmittedAt(LocalDateTime submittedAt) {
        this.submittedAt = submittedAt;
    }
}
