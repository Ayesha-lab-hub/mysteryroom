package com.mysteryroom.entity;

import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "mystery_cases")
public class MysteryCase {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 50)
    private String caseNumber; // e.g. "CASE #001"

    @Column(nullable = false, length = 150)
    private String title;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String description;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private Difficulty difficulty;

    @Column(nullable = false)
    private Long culpritSuspectId;

    @Column(nullable = false, length = 100)
    private String correctMotive;

    @OneToMany(mappedBy = "mysteryCase", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Suspect> suspects = new ArrayList<>();

    @OneToMany(mappedBy = "mysteryCase", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Location> locations = new ArrayList<>();

    @OneToMany(mappedBy = "mysteryCase", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Evidence> evidence = new ArrayList<>();

    @OneToMany(mappedBy = "mysteryCase", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Puzzle> puzzles = new ArrayList<>();

    public MysteryCase() {
    }

    public MysteryCase(String caseNumber, String title, String description, Difficulty difficulty, Long culpritSuspectId, String correctMotive) {
        this.caseNumber = caseNumber;
        this.title = title;
        this.description = description;
        this.difficulty = difficulty;
        this.culpritSuspectId = culpritSuspectId;
        this.correctMotive = correctMotive;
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

    public Long getCulpritSuspectId() {
        return culpritSuspectId;
    }

    public void setCulpritSuspectId(Long culpritSuspectId) {
        this.culpritSuspectId = culpritSuspectId;
    }

    public String getCorrectMotive() {
        return correctMotive;
    }

    public void setCorrectMotive(String correctMotive) {
        this.correctMotive = correctMotive;
    }

    public List<Suspect> getSuspects() {
        return suspects;
    }

    public void setSuspects(List<Suspect> suspects) {
        this.suspects = suspects;
    }

    public List<Location> getLocations() {
        return locations;
    }

    public void setLocations(List<Location> locations) {
        this.locations = locations;
    }

    public List<Evidence> getEvidence() {
        return evidence;
    }

    public void setEvidence(List<Evidence> evidence) {
        this.evidence = evidence;
    }

    public List<Puzzle> getPuzzles() {
        return puzzles;
    }

    public void setPuzzles(List<Puzzle> puzzles) {
        this.puzzles = puzzles;
    }
}
