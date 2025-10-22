package com.example.armandinho.model.dto;

public record GrammarQuestionDTO(
        Long id,
        String correctAnswer,
        String wrongAnswer,
        MemoryCardDTO image
) {
}
