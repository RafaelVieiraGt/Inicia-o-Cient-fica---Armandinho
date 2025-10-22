package com.example.armandinho.model.dto;

import com.example.armandinho.model.dto.AnswerDTO;

import java.util.List;

public record Question(
        String imageSrc,
        List<AnswerDTO> answers
) {}
