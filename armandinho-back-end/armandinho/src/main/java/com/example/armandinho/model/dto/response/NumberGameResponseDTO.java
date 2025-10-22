package com.example.armandinho.model.dto.response;

import com.example.armandinho.model.entity.NumberQuestion;

public record NumberGameResponseDTO(
        String number,
        String correctAnswer,

        String wrongAnswer
) {

    public NumberGameResponseDTO(NumberQuestion question) {
        this (
                question.getNumber(),
                question.getCorrectAnswer(),
                question.getWrongAnswer()
        );
    }
}
