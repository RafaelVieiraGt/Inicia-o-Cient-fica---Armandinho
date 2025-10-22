package com.example.armandinho.model.dto.response;

import com.example.armandinho.model.dto.MemoryCardDTO;

import java.util.List;

public record MemoryGameResponseDTO(
        Long level,
        List<MemoryCardDTO> cards
) {
}
