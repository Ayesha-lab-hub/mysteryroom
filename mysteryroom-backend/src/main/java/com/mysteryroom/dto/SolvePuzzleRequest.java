package com.mysteryroom.dto;

import jakarta.validation.constraints.NotBlank;

public class SolvePuzzleRequest {

    @NotBlank(message = "Answer cannot be blank")
    private String answer;

    public SolvePuzzleRequest() {
    }

    public SolvePuzzleRequest(String answer) {
        this.answer = answer;
    }

    public String getAnswer() {
        return answer;
    }

    public void setAnswer(String answer) {
        this.answer = answer;
    }
}
