import './memoryGame.css'
import image from '../../assets/memoryAsset.svg'

import memoryBg from '../../assets/memory/defaultMemoryCardBg.svg'
import banana from '../../assets/memory/banana.svg'
import { useState, useRef, useEffect } from 'react'
import { type MemoryCard, type MemoryGame } from '../../model/MemoryGame'
import get from '../../services/apiService'

export default function MemoryGame() {
    // 3. Estados do Jogo
    const [level, setLevel] = useState<number>(1); // Nível atual
    const [cards, setCards] = useState<MemoryCard[]>(); // Array de cards vindo da API
    const [isLoading, setIsLoading] = useState<boolean>(true); // Controle de loading
    const [columnCount, setColumnCount] = useState<number>(2); // Para o layout da grid

    // Estados da lógica do jogo
    const [flippedCards, setFlippedCards] = useState<MemoryCard[]>(); // Guarda os ÍNDICES dos cards virados (máx 2)
    const [matchedCards, setMatchedCards] = useState<MemoryCard[]>([]); // Guarda os 'elementName' dos pares encontrados
    
    // Timer para "desvirar" os cards
    const flipTimeout = useRef(null);

    // 4. Efeito para buscar os dados da API quando o nível muda
    useEffect(() => {
        const fetchGameData = async () => {
            setIsLoading(true);
            // Limpa estados antigos
            setFlippedCards([]);
            setMatchedCards([]);
            if (flipTimeout.current) {
                clearTimeout(flipTimeout.current);
            }

            try {
                const response = await get<MemoryGame>(`http://localhost:8080/memory-game/generate/level/${level}`);
                
                const data = await response; // Espera MemoryGameResponseDTO

                // Damos a cada card um 'instanceId' único para usar como key no React
                // e embaralhamos a ordem deles.
                const processedCards = data.cards.map((card, index) => ({
                    ...card,
                    instanceId: index // ID único para esta "rodada"
                }));
                
                setCards(processedCards);
                setLevel(data.level); // Atualiza o nível (caso a API mude)
                
                setColumnCount(Math.ceil(data.cards.length / 2));

            } catch (error) {
                console.error("Erro no MemoryGame:", error);
                // Adicionar lógica para mostrar erro ao usuário aqui
            } finally {
                setIsLoading(false);
            }
        };

        fetchGameData();
        
        // Limpa o timeout se o componente for desmontado
        return () => {
            if (flipTimeout.current) {
                clearTimeout(flipTimeout.current);
            }
        };
    }, [level]);

    // 5. Efeito para checar se os cards virados formam um par
    useEffect(() => {
        // Se não temos 2 cards virados, não faz nada
        if (flippedCards.length < 2) return;

        const [firstCardIndex, secondCardIndex] = flippedCards;
        const firstCard = cards[firstCardIndex];
        const secondCard = cards[secondCardIndex];

        // Se formou par (com base no 'elementName')
        if (firstCard.elementName === secondCard.elementName) {
            setMatchedCards((prev) => [...prev, firstCard.elementName]);
            setFlippedCards([]); // Limpa os cards virados
        } else {
            // Se não formou par, espera 1 segundo e desvira
            flipTimeout.current = setTimeout(() => {
                setFlippedCards([]);
            }, 1000);
        }
    }, [flippedCards, cards]);

    // 6. Efeito para checar a condição de vitória (passar de nível)
    useEffect(() => {
        if (cards.length === 0) return; // Não faz nada se os cards não carregaram

        // A vitória ocorre quando o número de pares encontrados
        // é igual à metade do total de cards.
        if (matchedCards.length === cards.length / 2) {
            alert(`Nível ${level} completo! Indo para o próximo...`);
            // Incrementa o nível, o que vai disparar o primeiro useEffect
            // e carregar o próximo nível.
            setLevel((prevLevel) => prevLevel + 1);
        }
    }, [matchedCards, cards, level]);

    // 7. Lógica de clique no card
    const handleCardClick = (cardIndex) => {
        // Pega o card que foi clicado
        const clickedCard = cards[cardIndex];

        // Impede o clique se:
        // 1. O jogo está esperando o timeout para desvirar
        // 2. O card clicado já é um par encontrado
        // 3. O card clicado já está virado
        if (flippedCards.length === 2 || 
            matchedCards.includes(clickedCard.elementName) ||
            flippedCards.includes(cardIndex)
        ) {
            return;
        }

        // Adiciona o card aos "virados"
        setFlippedCards((prev) => [...prev, cardIndex]);
    };
    return (
        <main className='main-memory-game'>
            <h1>Jogo da Memória</h1>

            <div className='progress-container'>
                <img src={image} alt='imagem ilustrativa' />
                <h1>Nível 3</h1>
            </div>

            {/* Mudar para ser o length do array que vir do back */}
            <div className={`game-container cols-${columnCount}`}>
                <MemoryCard backImage={memoryBg} frontImage={banana} />
                <MemoryCard backImage={memoryBg} frontImage={banana} />
                <MemoryCard backImage={memoryBg} frontImage={banana} />
                <MemoryCard backImage={memoryBg} frontImage={banana} />
                <MemoryCard backImage={memoryBg} frontImage={banana} />
                <MemoryCard backImage={memoryBg} frontImage={banana} />
            </div>

            <footer>

            </footer>
        </main>
    )
}