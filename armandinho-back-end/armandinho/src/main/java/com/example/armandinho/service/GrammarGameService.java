package com.example.armandinho.service;

import com.example.armandinho.infra.mapper.GrammarQuestionMapper;
import com.example.armandinho.infra.mapper.MemoryCardMapper;
import com.example.armandinho.infra.repository.GrammarQuestionRepository;
import com.example.armandinho.infra.repository.MemoryCardRepository;
import com.example.armandinho.model.dto.AnswerDTO;
import com.example.armandinho.model.dto.GrammarQuestionDTO;
import com.example.armandinho.model.dto.MemoryCardDTO;
import com.example.armandinho.model.dto.Question;
import com.example.armandinho.model.dto.response.GrammarGameReponseDTO;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

@Service
public class GrammarGameService {

    private final GrammarQuestionRepository grammarQuestionRepository;

    public GrammarGameService(GrammarQuestionRepository grammarQuestionRepository) {
        this.grammarQuestionRepository = grammarQuestionRepository;
    }


    public GrammarGameReponseDTO generateGame() {
        List<GrammarQuestionDTO> questions = GrammarQuestionMapper.convertToDTO(grammarQuestionRepository.findAll());
        Collections.shuffle(questions);

        GrammarGameReponseDTO response = new GrammarGameReponseDTO(
                this.buildQuestionReturn(questions)
        );
        return response;
    }

    private List<Question> buildQuestionReturn(List<GrammarQuestionDTO> questionsDto) {
        List<Question> response = new ArrayList<>();
        for (var dto : questionsDto) {
            var question = new Question(
                    dto.image().image(),
                    List.of(new AnswerDTO(dto.correctAnswer(), Boolean.TRUE), new AnswerDTO(dto.wrongAnswer(), Boolean.FALSE))
            );

            response.add(question);
        }

        return response;
    }
}
