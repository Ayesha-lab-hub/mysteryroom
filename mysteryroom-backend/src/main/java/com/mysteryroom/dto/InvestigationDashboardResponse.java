package com.mysteryroom.dto;

import com.mysteryroom.entity.Difficulty;
import com.mysteryroom.entity.InvestigationStatus;

import java.time.LocalDateTime;
import java.util.List;

public class InvestigationDashboardResponse {
    private Long id;
    private Long caseId;
    private String caseNumber;
    private String title;
    private String description;
    private Difficulty difficulty;
    private InvestigationStatus status;
    private LocalDateTime startedAt;
    private LocalDateTime completedAt;
    private int progressPercentage;

    private int totalEvidenceCount;
    private int discoveredEvidenceCount;
    private int totalPuzzleCount;
    private int solvedPuzzleCount;

    private List<SuspectResponse> suspects;
    private List<LocationResponse> locations;
    private List<EvidenceResponse> discoveredEvidence;
    private List<PuzzleResponse> puzzles;

    public InvestigationDashboardResponse() {
    }

    public InvestigationDashboardResponse(Long id, Long caseId, String caseNumber, String title,
                                          String description, Difficulty difficulty,
                                          InvestigationStatus status, LocalDateTime startedAt,
                                          LocalDateTime completedAt, int progressPercentage,
                                          int totalEvidenceCount, int discoveredEvidenceCount,
                                          int totalPuzzleCount, int solvedPuzzleCount,
                                          List<SuspectResponse> suspects, List<LocationResponse> locations,
                                          List<EvidenceResponse> discoveredEvidence, List<PuzzleResponse> puzzles) {
        this.id = id;
        this.caseId = caseId;
        this.caseNumber = caseNumber;
        this.title = title;
        this.description = description;
        this.difficulty = difficulty;
        this.status = status;
        this.startedAt = startedAt;
        this.completedAt = completedAt;
        this.progressPercentage = progressPercentage;
        this.totalEvidenceCount = totalEvidenceCount;
        this.discoveredEvidenceCount = discoveredEvidenceCount;
        this.totalPuzzleCount = totalPuzzleCount;
        this.solvedPuzzleCount = solvedPuzzleCount;
        this.suspects = suspects;
        this.locations = locations;
        this.discoveredEvidence = discoveredEvidence;
        this.puzzles = puzzles;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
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

    public InvestigationStatus getStatus() {
        return status;
    }

    public void setStatus(InvestigationStatus status) {
        this.status = status;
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

    public int getProgressPercentage() {
        return progressPercentage;
    }

    public void setProgressPercentage(int progressPercentage) {
        this.progressPercentage = progressPercentage;
    }

    public int getTotalEvidenceCount() {
        return totalEvidenceCount;
    }

    public void setTotalEvidenceCount(int totalEvidenceCount) {
        this.totalEvidenceCount = totalEvidenceCount;
    }

    public int getDiscoveredEvidenceCount() {
        return discoveredEvidenceCount;
    }

    public void setDiscoveredEvidenceCount(int discoveredEvidenceCount) {
        this.discoveredEvidenceCount = discoveredEvidenceCount;
    }

    public int getTotalPuzzleCount() {
        return totalPuzzleCount;
    }

    public void setTotalPuzzleCount(int totalPuzzleCount) {
        this.totalPuzzleCount = totalPuzzleCount;
    }

    public int getSolvedPuzzleCount() {
        return solvedPuzzleCount;
    }

    public void setSolvedPuzzleCount(int solvedPuzzleCount) {
        this.solvedPuzzleCount = solvedPuzzleCount;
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

    public List<EvidenceResponse> getDiscoveredEvidence() {
        return discoveredEvidence;
    }

    public void setDiscoveredEvidence(List<EvidenceResponse> discoveredEvidence) {
        this.discoveredEvidence = discoveredEvidence;
    }

    public List<PuzzleResponse> getPuzzles() {
        return puzzles;
    }

    public void setPuzzles(List<PuzzleResponse> puzzles) {
        this.puzzles = puzzles;
    }
}
