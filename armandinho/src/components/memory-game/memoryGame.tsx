import './memoryGame.css'
import image from '../../assets/memoryAsset.svg'

// 1. IMPORT DE IMAGENS ESTÁTICAS REMOVIDO (exceto o fundo)
import memoryBg from '../../assets/memory/defaultMemoryCardBg.svg'

import { useState, useRef, useEffect } from 'react'
// 2. AJUSTE O SEU TIPO 'MemoryCard' para incluir o campo da imagem
//    Estou assumindo que o tipo agora tem 'imageSrc: string'
import { type MemoryCard as ApiMemoryCard, type MemoryGame } from '../../model/MemoryGame'
import get from '../../services/apiService'
import MemoryCardComponent from '../memory-card/memoryCardComponent'
import ModalComponent from '../shared/modal/modal'
import Header from '../Header/header'

// 3. MAPA DE IMAGENS REMOVIDO

// Tipo interno para adicionar o instanceId
type MemoryCard = ApiMemoryCard & {
    instanceId: number;
};


export default function MemoryGame() {
    const [level, setLevel] = useState<number>(1);
    const [showModal, setShowModal] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [columnCount, setColumnCount] = useState<number>(2);
    const [cards, setCards] = useState<MemoryCard[]>([]);
    const [flippedCards, setFlippedCards] = useState<number[]>([]);
    const [matchedCards, setMatchedCards] = useState<string[]>([]);

    const modalTitle = "Parabéns! Você conseguiu.";
    const modalSubtitle = "Prepare-se para o próximo nível";

    const flipTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

    // 4. Efeito para buscar os dados da API
    useEffect(() => {
        const fetchGameData = async () => {
            setIsLoading(true);
            setFlippedCards([]);
            setMatchedCards([]);
            if (flipTimeout.current) {
                clearTimeout(flipTimeout.current);
            }

            try {
                const data = await get<MemoryGame>(`http://10.0.0.104:8080/memory-game/generate/level/${level}`);

                const processedCards: MemoryCard[] = data.cards.map((card, index) => {
                    return {
                        ...card,
                        instanceId: index
                    };
                });

                setCards(processedCards);
                setLevel(data.level);
                setColumnCount(columnCount + 2);

            } catch (error) {
                console.error("Erro no MemoryGame:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchGameData();

        return () => {
            if (flipTimeout.current) {
                clearTimeout(flipTimeout.current);
            }
        };
    }, [level]);

    // 5. Efeito para checar pares (NENHUMA MUDANÇA AQUI)
    // A lógica continua usando 'elementName' para comparar
    useEffect(() => {
        if (cards.length === 0 || flippedCards.length < 2) return;

        const [firstCardIndex, secondCardIndex] = flippedCards;
        const firstCard = cards[firstCardIndex];
        const secondCard = cards[secondCardIndex];

        if (firstCard.elementName === secondCard.elementName) {
            setMatchedCards((prev) => [...prev, firstCard.elementName]);
            setFlippedCards([]);
        } else {
            flipTimeout.current = setTimeout(() => {
                setFlippedCards([]);
            }, 1000);
        }
    }, [flippedCards, cards]);

    useEffect(() => {
        if (cards.length === 0) return;

        // A condição de vitória
        if (matchedCards.length === cards.length / 2) {
            setTimeout(() => {
                toggleModal()
            }, 500);
        }
    }, [matchedCards, cards]);

    const handleCardClick = (clickedInstanceId: number) => {
        const clickedCard = cards[clickedInstanceId];

        if (flippedCards.length === 2 ||
            matchedCards.includes(clickedCard.elementName) ||
            flippedCards.includes(clickedInstanceId)
        ) {
            return;
        }
        setFlippedCards((prev) => [...prev, clickedInstanceId]);
    };

    function toggleModal(): void {
        if (showModal) {
            setShowModal(!showModal)
            setLevel(level + 1)
        }
        setShowModal(!showModal);
    }

    return (
        <div>
            <Header />
            <main className='main-memory-game'>
                {showModal ? (
                    <ModalComponent onClose={() => toggleModal()} title={modalTitle} subTitle={modalSubtitle}></ModalComponent>
                ) : (<div></div>)}
                <h1>Jogo da Memória</h1>

                <div className='progress-container'>
                    <img src={image} alt='imagem ilustrativa' />
                    <h1>Nível {level}</h1>
                </div>

                <div className={`game-container cols-${columnCount}`}>
                    {isLoading ? (
                        <p>Carregando nível...</p>
                    ) : (
                        cards.map((card) => {
                            const isCardFlipped =
                                flippedCards.includes(card.instanceId) ||
                                matchedCards.includes(card.elementName);

                            return (
                                <MemoryCardComponent
                                    key={card.instanceId}
                                    backImage={memoryBg}
                                    frontImage={card.image}
                                    isFlipped={isCardFlipped}
                                    onClick={() => handleCardClick(card.instanceId)}
                                />
                            )
                        })
                    )}
                </div>

                <footer>
                </footer>
            </main>
        </div>
    )
}