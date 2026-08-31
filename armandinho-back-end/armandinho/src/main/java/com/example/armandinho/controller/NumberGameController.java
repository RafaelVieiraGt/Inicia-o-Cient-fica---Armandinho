package com.example.armandinho.controller;

import com.example.armandinho.model.dto.response.NumberGameResponseDTO;
import com.example.armandinho.service.NumberGameService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("number-game")
@CrossOrigin(origins = "http://10.0.0.104:5173")
public class NumberGameController {

    private final NumberGameService numberGameService;

    public NumberGameController(NumberGameService numberGameService) {
        this.numberGameService = numberGameService;
    }

    @GetMapping("generate")
    public ResponseEntity<List<NumberGameResponseDTO>> generateNumberGame() {
        return new ResponseEntity<>(this.numberGameService.generateQuestions(), HttpStatus.OK);
    }
}
