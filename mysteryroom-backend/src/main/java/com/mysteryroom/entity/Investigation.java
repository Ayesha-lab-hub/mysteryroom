package com.mysteryroom.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "investigations", uniqueConstraints = {
    // Unique partial or checked in service logic: "A user can have only one IN_PROGRESS investigation per case"
})
public class Investigation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "case_id", nullable = false)
    private MysteryCase mysteryCase;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private InvestigationStatus status = InvestigationStatus.IN_PROGRESS;

    @Column(nullable = false)
    private LocalDateTime startedAt = LocalDateTime.now();

    @Column(nullable = true)
    private LocalDateTime completedAt;

    @ManyToMany(fetch = FetchType.LAZY)
    @JoinTable(
        name = "investigation_evidence",
        joinColumns = @JoinColumn(name = "investigation_id"),
        inverseJoinColumns = @JoinColumn(name = "evidence_id")
    )
    private Set<Evidence> discoveredEvidence = new HashSet<>();

    @ManyToMany(fetch = FetchType.LAZY)
    @JoinTable(
        name = "investigation_puzzles",
        joinColumns = @JoinColumn(name = "investigation_id"),
        inverseJoinColumns = @JoinColumn(name = "puzzle_id")
    )
    private Set<Puzzle> solvedPuzzles = new HashSet<>();

    @ElementCollection(fetch = FetchType.LAZY)
    @CollectionTable(name = "investigation_visited_locations", joinColumns = @JoinColumn(name = "investigation_id"))
    @Column(name = "location_id")
    private Set<Long> visitedLocationIds = new HashSet<>();

    public Investigation() {
    }

    public Investigation(User user, MysteryCase mysteryCase) {
        this.user = user;
        this.mysteryCase = mysteryCase;
        this.status = InvestigationStatus.IN_PROGRESS;
        this.startedAt = LocalDateTime.now();
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public MysteryCase getMysteryCase() {
        return mysteryCase;
    }

    public void setMysteryCase(MysteryCase mysteryCase) {
        this.mysteryCase = mysteryCase;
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

    public Set<Evidence> getDiscoveredEvidence() {
        return discoveredEvidence;
    }

    public void setDiscoveredEvidence(Set<Evidence> discoveredEvidence) {
        this.discoveredEvidence = discoveredEvidence;
    }

    public Set<Puzzle> getSolvedPuzzles() {
        return solvedPuzzles;
    }

    public void setSolvedPuzzles(Set<Puzzle> solvedPuzzles) {
        this.solvedPuzzles = solvedPuzzles;
    }

    public Set<Long> getVisitedLocationIds() {
        return visitedLocationIds;
    }

    public void setVisitedLocationIds(Set<Long> visitedLocationIds) {
        this.visitedLocationIds = visitedLocationIds;
    }
}
