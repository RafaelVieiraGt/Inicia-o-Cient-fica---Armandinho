package com.example.armandinho.service;

import com.example.armandinho.infra.mapper.NumberGameMapper;
import com.example.armandinho.infra.repository.NumberQuestionRepository;
import com.example.armandinho.model.dto.response.NumberGameResponseDTO;
import com.example.armandinho.model.entity.NumberQuestion;
import org.springframework.stereotype.Service;

import java.util.Collections;
import java.util.List;

@Service
public class NumberGameService {

    private final NumberQuestionRepository numberQuestionRepository;

    public NumberGameService(NumberQuestionRepository numberQuestionRepository) {
        this.numberQuestionRepository = numberQuestionRepository;
    }

    public List<NumberGameResponseDTO> generateQuestions() {
        List<NumberQuestion> questions = this.numberQuestionRepository.findAll();
        Collections.shuffle(questions);

        return NumberGameMapper.convertToDTO(questions);
    }
}
