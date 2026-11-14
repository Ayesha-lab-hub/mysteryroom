package com.mysteryroom.dto;

import com.mysteryroom.entity.Difficulty;
import java.util.List;

public class CaseDetailResponse {
    private Long id;
    private String caseNumber;
    private String title;
    private String description;
    private Difficulty difficulty;
    private List<SuspectResponse> suspects;
    private List<LocationResponse> locations;
    private String playerStatus;
    private Long activeInvestigationId;

    public CaseDetailResponse() {
    }

    public CaseDetailResponse(Long id, String caseNumber, String title, String description,
                              Difficulty difficulty, List<SuspectResponse> suspects,
                              List<LocationResponse> locations, String playerStatus,
                              Long activeInvestigationId) {
        this.id = id;
        this.caseNumber = caseNumber;
        this.title = title;
        this.description = description;
        this.difficulty = difficulty;
        this.suspects = suspects;
        this.locations = locations;
        this.playerStatus = playerStatus;
        this.activeInvestigationId = activeInvestigationId;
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

    public List<SuspectResponse> getSuspects() {
        return suspects;
    }

    public void setSuspects(List<SuspectResponse> suspects) {
        this.suspects = suspects;
    }

    public List<LocationResponse> getLocations() {
        return locations;
    }

    public void setLocations(List<LocationResponse> locations) {
        this.locations = locations;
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
}
