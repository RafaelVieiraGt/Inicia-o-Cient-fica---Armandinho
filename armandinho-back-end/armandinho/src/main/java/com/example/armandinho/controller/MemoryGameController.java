package com.example.armandinho.controller;

import com.example.armandinho.model.dto.response.MemoryGameResponseDTO;
import com.example.armandinho.service.MemoryGameService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("memory-game")
@CrossOrigin(origins = "http://10.0.0.104:5173")
public class MemoryGameController {

    private final MemoryGameService memoryGameService;

     public MemoryGameController(MemoryGameService memoryGameService) {
        this.memoryGameService = memoryGameService;
    }

    @GetMapping("generate/level/{level}")
    public ResponseEntity<MemoryGameResponseDTO> getMemoryGameLevel(@PathVariable("level") Long level) {
         return new ResponseEntity<MemoryGameResponseDTO>(memoryGameService.getMemoryGame(level), HttpStatus.OK);
    }
}
