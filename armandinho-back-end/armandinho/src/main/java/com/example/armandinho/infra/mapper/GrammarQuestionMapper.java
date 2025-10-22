package com.example.armandinho.infra.mapper;

import com.example.armandinho.model.dto.GrammarQuestionDTO;
import com.example.armandinho.model.dto.MemoryCardDTO;
import com.example.armandinho.model.entity.GrammarQuestion;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class GrammarQuestionMapper {

    public static List<GrammarQuestionDTO> convertToDTO(List<GrammarQuestion> questions) {
        List<GrammarQuestionDTO> response = new ArrayList<>();
        for (var question : questions) {
            var imageDTO = new MemoryCardDTO(
                    question.getImage().getId(),
                    question.getImage().getElementName(),
                    question.getImage().getImage()
            );

            response.add(new GrammarQuestionDTO(
                    question.getId(),
                    question.getCorrectAnswer(),
                    question.getWrongAnswer(),
                    imageDTO
            ));
        }

        return response;
    }
}
