package com.mysteryroom.dto;

import com.mysteryroom.entity.Difficulty;

public class CaseSummaryResponse {
    private Long id;
    private String caseNumber;
    private String title;
    private String description;
    private Difficulty difficulty;
    private String playerStatus; // "NOT_STARTED", "IN_PROGRESS", "COMPLETED"
    private Long activeInvestigationId;
    private Long latestInvestigationId;

    public CaseSummaryResponse() {
    }

    public CaseSummaryResponse(Long id, String caseNumber, String title, String description,
                               Difficulty difficulty, String playerStatus,
                               Long activeInvestigationId, Long latestInvestigationId) {
        this.id = id;
        this.caseNumber = caseNumber;
        this.title = title;
        this.description = description;
        this.difficulty = difficulty;
        this.playerStatus = playerStatus;
        this.activeInvestigationId = activeInvestigationId;
        this.latestInvestigationId = latestInvestigationId;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getCaseNumber() {
        return caseNumber;
    }

    public void setCaseNumber(String caseNumber) {
        this.caseNumber = caseNumber;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Difficulty getDifficulty() {
        return difficulty;
    }

    public void setDifficulty(Difficulty difficulty) {
        this.difficulty = difficulty;
    }

    public String getPlayerStatus() {
        return playerStatus;
    }

    public void setPlayerStatus(String playerStatus) {
        this.playerStatus = playerStatus;
    }

    public Long getActiveInvestigationId() {
        return activeInvestigationId;
    }

    public void setActiveInvestigationId(Long activeInvestigationId) {
        this.activeInvestigationId = activeInvestigationId;
    }

    public Long getLatestInvestigationId() {
        return latestInvestigationId;
    }

    public void setLatestInvestigationId(Long latestInvestigationId) {
        this.latestInvestigationId = latestInvestigationId;
    }
}
