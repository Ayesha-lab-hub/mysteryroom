package com.mysteryroom.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "accusations")
public class Accusation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "investigation_id", nullable = false, unique = true)
    private Investigation investigation;

    @Column(nullable = false)
    private Long accusedSuspectId;

    @Column(nullable = false, length = 100)
    private String motive;

    @ManyToMany(fetch = FetchType.LAZY)
    @JoinTable(
        name = "accusation_supporting_evidence",
        joinColumns = @JoinColumn(name = "accusation_id"),
        inverseJoinColumns = @JoinColumn(name = "evidence_id")
    )
    private Set<Evidence> supportingEvidence = new HashSet<>();

    @Column(nullable = false)
    private int score;

    @Column(nullable = false)
    private boolean isCulpritCorrect;

    @Column(nullable = false)
    private boolean isMotiveCorrect;

    @Column(nullable = false)
    private LocalDateTime submittedAt = LocalDateTime.now();

    public Accusation() {
    }

    public Accusation(Investigation investigation, Long accusedSuspectId, String motive, Set<Evidence> supportingEvidence, int score, boolean isCulpritCorrect, boolean isMotiveCorrect) {
        this.investigation = investigation;
        this.accusedSuspectId = accusedSuspectId;
        this.motive = motive;
        this.supportingEvidence = supportingEvidence;
        this.score = score;
        this.isCulpritCorrect = isCulpritCorrect;
        this.isMotiveCorrect = isMotiveCorrect;
        this.submittedAt = LocalDateTime.now();
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Investigation getInvestigation() {
        return investigation;
    }

    public void setInvestigation(Investigation investigation) {
        this.investigation = investigation;
    }

    public Long getAccusedSuspectId() {
        return accusedSuspectId;
    }

    public void setAccusedSuspectId(Long accusedSuspectId) {
        this.accusedSuspectId = accusedSuspectId;
    }

    public String getMotive() {
        return motive;
    }

    public void setMotive(String motive) {
        this.motive = motive;
    }

    public Set<Evidence> getSupportingEvidence() {
        return supportingEvidence;
    }

    public void setSupportingEvidence(Set<Evidence> supportingEvidence) {
        this.supportingEvidence = supportingEvidence;
    }

    public int getScore() {
        return score;
    }

    public void setScore(int score) {
        this.score = score;
    }

    public boolean isCulpritCorrect() {
        return isCulpritCorrect;
    }

    public void setCulpritCorrect(boolean culpritCorrect) {
        isCulpritCorrect = culpritCorrect;
    }

    public boolean isMotiveCorrect() {
        return isMotiveCorrect;
    }

    public void setMotiveCorrect(boolean motiveCorrect) {
        isMotiveCorrect = motiveCorrect;
    }

    public LocalDateTime getSubmittedAt() {
        return submittedAt;
    }

    public void setSubmittedAt(LocalDateTime submittedAt) {
        this.submittedAt = submittedAt;
    }
}
