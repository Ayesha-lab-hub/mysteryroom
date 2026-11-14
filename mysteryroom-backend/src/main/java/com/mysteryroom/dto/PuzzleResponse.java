package com.mysteryroom.dto;

import com.mysteryroom.entity.PuzzleType;

public class PuzzleResponse {
    private Long id;
    private String title;
    private PuzzleType type;
    private String question;
    private String hint;
    private boolean isSolved;
    private String unlockedEvidenceTitle;

    public PuzzleResponse() {
    }

    public PuzzleResponse(Long id, String title, PuzzleType type, String question, String hint, boolean isSolved, String unlockedEvidenceTitle) {
        this.id = id;
        this.title = title;
        this.type = type;
        this.question = question;
        this.hint = hint;
        this.isSolved = isSolved;
        this.unlockedEvidenceTitle = unlockedEvidenceTitle;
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

    public PuzzleType getType() {
        return type;
    }

    public void setType(PuzzleType type) {
        this.type = type;
    }

    public String getQuestion() {
        return question;
    }

    public void setQuestion(String question) {
        this.question = question;
    }

    public String getHint() {
        return hint;
    }

    public void setHint(String hint) {
        this.hint = hint;
    }

    public boolean isSolved() {
        return isSolved;
    }

    public void setSolved(boolean solved) {
        isSolved = solved;
    }

    public String getUnlockedEvidenceTitle() {
        return unlockedEvidenceTitle;
    }

    public void setUnlockedEvidenceTitle(String unlockedEvidenceTitle) {
        this.unlockedEvidenceTitle = unlockedEvidenceTitle;
    }
}
