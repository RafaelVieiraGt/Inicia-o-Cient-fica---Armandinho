package com.example.armandinho.infra.mapper;

import com.example.armandinho.model.dto.MemoryCardDTO;
import com.example.armandinho.model.entity.Images;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class MemoryCardMapper {

    public static List<MemoryCardDTO> convertToDTO(List<Images> imagesList) {
        return imagesList
                .stream()
                // Convertendo cada entidade para DTO
                .map(MemoryCardDTO::new)
                .collect(Collectors.toList());
    }
}
