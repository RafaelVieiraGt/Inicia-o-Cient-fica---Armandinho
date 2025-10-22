package com.example.armandinho.model.dto.response;

import com.example.armandinho.model.dto.AnswerDTO;
import com.example.armandinho.model.dto.Question;

import java.util.List;

public record GrammarGameReponseDTO(
        List<Question> questions
) {
}

