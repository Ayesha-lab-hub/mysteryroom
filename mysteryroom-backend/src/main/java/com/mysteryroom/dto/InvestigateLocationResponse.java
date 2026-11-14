package com.mysteryroom.dto;

import java.util.List;

public class InvestigateLocationResponse {
    private Long locationId;
    private String locationName;
    private List<EvidenceResponse> newlyDiscoveredEvidence;
    private String message;

    public InvestigateLocationResponse() {
    }

    public InvestigateLocationResponse(Long locationId, String locationName, List<EvidenceResponse> newlyDiscoveredEvidence, String message) {
        this.locationId = locationId;
        this.locationName = locationName;
        this.newlyDiscoveredEvidence = newlyDiscoveredEvidence;
        this.message = message;
    }

    public Long getLocationId() {
        return locationId;
    }

    public void setLocationId(Long locationId) {
        this.locationId = locationId;
    }

    public String getLocationName() {
        return locationName;
    }

    public void setLocationName(String locationName) {
        this.locationName = locationName;
    }

    public List<EvidenceResponse> getNewlyDiscoveredEvidence() {
        return newlyDiscoveredEvidence;
    }

    public void setNewlyDiscoveredEvidence(List<EvidenceResponse> newlyDiscoveredEvidence) {
        this.newlyDiscoveredEvidence = newlyDiscoveredEvidence;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
}
