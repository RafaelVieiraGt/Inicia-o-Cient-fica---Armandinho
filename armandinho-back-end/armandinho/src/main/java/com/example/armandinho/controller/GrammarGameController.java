package com.example.armandinho.controller;

import com.example.armandinho.model.dto.response.GrammarGameReponseDTO;
import com.example.armandinho.service.GrammarGameService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("grammar-game")
@CrossOrigin(origins = "http://10.0.0.104:5173")
public class GrammarGameController {

    private final GrammarGameService grammarGameService;

    public GrammarGameController(GrammarGameService grammarGameService) {
        this.grammarGameService = grammarGameService;
    }

    @GetMapping("generate/grammar-game")
    public ResponseEntity<GrammarGameReponseDTO> generateGrammarGame() {
        return new ResponseEntity<GrammarGameReponseDTO>(grammarGameService.generateGame(), HttpStatus.OK);
    }
}
