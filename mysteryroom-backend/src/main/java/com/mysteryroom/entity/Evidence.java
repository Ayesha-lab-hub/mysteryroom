package com.mysteryroom.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;

@Entity
@Table(name = "evidence")
public class Evidence {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "case_id", nullable = false)
    @JsonIgnore
    private MysteryCase mysteryCase;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "location_id", nullable = true)
    @JsonIgnore
    private Location location;

    @Column(nullable = false, length = 150)
    private String title;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private EvidenceType type;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String content;

    @Column(nullable = false)
    private boolean isKeyEvidence;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "puzzle_id", nullable = true)
    private Puzzle lockedByPuzzle;

    public Evidence() {
    }

    public Evidence(MysteryCase mysteryCase, Location location, String title, EvidenceType type, String content, boolean isKeyEvidence, Puzzle lockedByPuzzle) {
        this.mysteryCase = mysteryCase;
        this.location = location;
        this.title = title;
        this.type = type;
        this.content = content;
        this.isKeyEvidence = isKeyEvidence;
        this.lockedByPuzzle = lockedByPuzzle;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public MysteryCase getMysteryCase() {
        return mysteryCase;
    }

    public void setMysteryCase(MysteryCase mysteryCase) {
        this.mysteryCase = mysteryCase;
    }

    public Location getLocation() {
        return location;
    }

    public void setLocation(Location location) {
        this.location = location;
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

    public boolean isKeyEvidence() {
        return isKeyEvidence;
    }

    public void setKeyEvidence(boolean keyEvidence) {
        isKeyEvidence = keyEvidence;
    }

    public Puzzle getLockedByPuzzle() {
        return lockedByPuzzle;
    }

    public void setLockedByPuzzle(Puzzle lockedByPuzzle) {
        this.lockedByPuzzle = lockedByPuzzle;
    }
}
