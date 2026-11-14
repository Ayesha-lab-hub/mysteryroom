package com.mysteryroom.dto;

import com.mysteryroom.entity.EvidenceType;

public class EvidenceResponse {
    private Long id;
    private String title;
    private EvidenceType type;
    private String content;
    private Long locationId;
    private String locationName;

    public EvidenceResponse() {
    }

    public EvidenceResponse(Long id, String title, EvidenceType type, String content, Long locationId, String locationName) {
        this.id = id;
        this.title = title;
        this.type = type;
        this.content = content;
        this.locationId = locationId;
        this.locationName = locationName;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public EvidenceType getType() {
        return type;
    }

    public void setType(EvidenceType type) {
        this.type = type;
    }

    public String getContent() {
        return content;
    }

    public void setContent(String content) {
        this.content = content;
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
}
