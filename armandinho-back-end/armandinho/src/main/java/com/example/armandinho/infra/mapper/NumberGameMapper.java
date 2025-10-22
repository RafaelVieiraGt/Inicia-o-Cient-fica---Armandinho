package com.example.armandinho.infra.mapper;

import com.example.armandinho.model.dto.response.NumberGameResponseDTO;
import com.example.armandinho.model.entity.NumberQuestion;

import java.util.List;
import java.util.stream.Collectors;

public class NumberGameMapper {

    public static List<NumberGameResponseDTO> convertToDTO(List<NumberQuestion> numberQuestions) {
        return numberQuestions
                .stream()
                // Convertendo cada entidade para DTO
                .map(NumberGameResponseDTO::new)
                .collect(Collectors.toList());
    }
}
