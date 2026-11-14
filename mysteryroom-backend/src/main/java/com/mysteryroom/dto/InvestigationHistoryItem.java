package com.mysteryroom.dto;

import com.mysteryroom.entity.Difficulty;
import com.mysteryroom.entity.InvestigationStatus;
import java.time.LocalDateTime;

public class InvestigationHistoryItem {
    private Long investigationId;
    private Long caseId;
    private String caseNumber;
    private String caseTitle;
    private Difficulty difficulty;
    private InvestigationStatus status;
    private Integer score;
    private Boolean isCulpritCorrect;
    private LocalDateTime startedAt;
    private LocalDateTime completedAt;

    public InvestigationHistoryItem() {
    }

    public InvestigationHistoryItem(Long investigationId, Long caseId, String caseNumber,
                                    String caseTitle, Difficulty difficulty, InvestigationStatus status,
                                    Integer score, Boolean isCulpritCorrect,
                                    LocalDateTime startedAt, LocalDateTime completedAt) {
        this.investigationId = investigationId;
        this.caseId = caseId;
        this.caseNumber = caseNumber;
        this.caseTitle = caseTitle;
        this.difficulty = difficulty;
        this.status = status;
        this.score = score;
        this.isCulpritCorrect = isCulpritCorrect;
        this.startedAt = startedAt;
        this.completedAt = completedAt;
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

    public Difficulty getDifficulty() {
        return difficulty;
    }

    public void setDifficulty(Difficulty difficulty) {
        this.difficulty = difficulty;
    }

    public InvestigationStatus getStatus() {
        return status;
    }

    public void setStatus(InvestigationStatus status) {
        this.status = status;
    }

    public Integer getScore() {
        return score;
    }

    public void setScore(Integer score) {
        this.score = score;
    }

    public Boolean getIsCulpritCorrect() {
        return isCulpritCorrect;
    }

    public void setIsCulpritCorrect(Boolean isCulpritCorrect) {
        this.isCulpritCorrect = isCulpritCorrect;
    }

    public LocalDateTime getStartedAt() {
        return startedAt;
    }

    public void setStartedAt(LocalDateTime startedAt) {
        this.startedAt = startedAt;
    }

    public LocalDateTime getCompletedAt() {
        return completedAt;
    }

    public void setCompletedAt(LocalDateTime completedAt) {
        this.completedAt = completedAt;
    }
}
