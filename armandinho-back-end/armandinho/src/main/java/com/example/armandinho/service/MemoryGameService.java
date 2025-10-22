package com.example.armandinho.service;

import com.example.armandinho.infra.mapper.MemoryCardMapper;
import com.example.armandinho.infra.repository.MemoryCardRepository;
import com.example.armandinho.model.dto.MemoryCardDTO;
import com.example.armandinho.model.dto.response.MemoryGameResponseDTO;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;
import java.util.stream.Stream;

@Service
public class MemoryGameService {

    private final MemoryCardRepository memoryCardRepository;

    public MemoryGameService(MemoryCardRepository memoryCardRepository){
        this.memoryCardRepository = memoryCardRepository;
    }
    public MemoryGameResponseDTO getMemoryGame(Long level) {
        List<MemoryCardDTO> cardList = MemoryCardMapper.convertToDTO(memoryCardRepository.findAll());
        return new MemoryGameResponseDTO(
                level,
                splitCards(level, cardList)
        );
    }

    private List<MemoryCardDTO> splitCards(Long level, List<MemoryCardDTO> cards) {
        var numberOfPairs = getNumberOfPairs(level, cards);

        // --- 2. Embaralhar a Lista Original para Seleção Aleatória ---
        List<MemoryCardDTO> shuffledList = new ArrayList<>(cards);
        Collections.shuffle(shuffledList);

        // --- 3. Extrair o Número Necessário de Cards Únicos ---
        List<MemoryCardDTO> selectedCards = shuffledList.subList(0, numberOfPairs);

        // --- 4. Duplicar os Cards para Formar os Pares ---
        List<MemoryCardDTO> gameCards = Stream.concat(selectedCards.stream(), selectedCards.stream())
                .collect(Collectors.toList());

        // --- 5. Embaralhar a Lista Final do Jogo ---
        Collections.shuffle(gameCards);

        return gameCards;

    }

    private static int getNumberOfPairs(Long level, List<MemoryCardDTO> cards) {
        var numberOfPairs = level.intValue() + 1;
        if (numberOfPairs <= 0) {
            throw new IllegalArgumentException("O número de pares deve ser maior que zero.");
        }
        if (cards == null || cards.isEmpty()) {
            throw new IllegalArgumentException("A lista de cards disponíveis não pode ser nula ou vazia.");
        }
        if (numberOfPairs > cards.size()) {
            throw new IllegalArgumentException("Não há cards únicos suficientes para formar a quantidade de pares solicitada.");
        }
        return numberOfPairs;
    }
}
