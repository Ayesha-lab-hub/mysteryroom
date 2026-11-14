package com.mysteryroom.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.util.List;

public class AccusationRequest {

    @NotNull(message = "Suspect must be chosen")
    private Long suspectId;

    @NotBlank(message = "Motive must be selected")
    private String motive;

    @NotNull(message = "Supporting evidence list must be provided")
    private List<Long> evidenceIds;

    public AccusationRequest() {
    }

    public AccusationRequest(Long suspectId, String motive, List<Long> evidenceIds) {
        this.suspectId = suspectId;
        this.motive = motive;
        this.evidenceIds = evidenceIds;
    }

    public Long getSuspectId() {
        return suspectId;
    }

    public void setSuspectId(Long suspectId) {
        this.suspectId = suspectId;
    }

    public String getMotive() {
        return motive;
    }

    public void setMotive(String motive) {
        this.motive = motive;
    }

    public List<Long> getEvidenceIds() {
        return evidenceIds;
    }

    public void setEvidenceIds(List<Long> evidenceIds) {
        this.evidenceIds = evidenceIds;
    }
}
