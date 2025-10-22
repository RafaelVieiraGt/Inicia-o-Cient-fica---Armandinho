package com.example.armandinho.model.dto;

import com.example.armandinho.model.entity.Images;

public record MemoryCardDTO(
        Long id,
        String elementName,
        String image
) {
    public MemoryCardDTO(Images images) {
        this(
                images.getId(),
                images.getElementName(),
                images.getImage()
        );
    }
}
