import './grammarGame.css'
import Button from '../shared/button/btn'
import { useEffect, useState } from 'react'
import { type Question, type Answer, type GrammarQuestions } from '../../model/GrammarQuestion'
import get from '../../services/apiService'
import shuffleInPlace from '../../utils/arrayUtils'
import ModalComponent from '../shared/modal/modal'
import { SpeakerService } from '../../services/speakerService'
import Header from '../Header/header'

export default function GrammarGame() {
    const url: string = 'grammar-game/generate/grammar-game';
    const speakerService: SpeakerService = new SpeakerService();

    const [questionIndex, setQuestionIndex] = useState<number>(0);
    const [questions, setQuestions] = useState<GrammarQuestions>();
    const [currentQuestion, setCurrentQuestion] = useState<Question>();
    const [isCorrect, setIsCorrect] = useState<boolean>();
    const [loading, setLoading] = useState<boolean>(true);
    const [showModal, setShowModal] = useState<boolean>(false);

    const [modalTitle, setModalTitle] = useState<string>('');
    const [modalSubtitle, setModalSubtitle] = useState<string>('');

    useEffect(() => {
        async function fetchGame() {
            try {
                setLoading(true);
                const response: GrammarQuestions = await get<GrammarQuestions>(url);
                setQuestions(response);
                nextQuestion(response);
            } catch {
                console.error("erro ao carregar as questões");
            } finally {
                setLoading(false);
            }
        }

        fetchGame();
    }, [])

    function nextQuestion(questions: GrammarQuestions): void {
        if (questions) {
            const currentQuestion = questions.questions[questionIndex];
            console.log(questions)
            // Embaralha respostas
            shuffleInPlace(currentQuestion.answers);

            setCurrentQuestion(currentQuestion);
            setQuestionIndex(questionIndex + 1);
        }
    }

    function verifyResponse(answer: Answer): void {
        speakerService.speak(answer.text);
        let title: string;
        let subtitle: string;

        if (answer.isCorrect) {
            title = 'Parabéns, é isso aí!'
            subtitle = `Você está correto, a maneira correta de escrever é ${answer.text}!`;
        } else {
            title = 'Poxa, não foi dessa vez...'
            subtitle = `passou perto, mas a meneira correta de escrever é ${foundCorrectAnswer() || ''}`
        }

        setModalTitle(title);
        setModalSubtitle(subtitle);
        setIsCorrect(answer.isCorrect);
        toggleModal(true);
    }

    function toggleModal(isOpen: boolean = false): void {
        if (!isOpen && isCorrect) {
            nextQuestion(questions!);
        }
        setShowModal(!showModal);
    }

    function foundCorrectAnswer(): string | null {
        let correctAnswer!: Answer;
        currentQuestion?.answers.map((answer) => {
            if (answer.isCorrect) {
                correctAnswer = answer;
            }
        })

        return correctAnswer?.text;
    }

    return (
        <div>
            <Header />
            <main className='main-grammar-game'>
                {showModal ? (
                    <ModalComponent onClose={() => toggleModal()} title={modalTitle} subTitle={modalSubtitle}></ModalComponent>
                ) : (<div></div>)}
                <h1>Ajude Armandinho a escolher a palavra correta!</h1>

                <div className='main-card'>
                    <h2>Escute com atenção 🔊</h2>
                    <img src={currentQuestion?.imageSrc} />
                    <div className='btn-area' >
                        {currentQuestion?.answers.map((answer, index) => (
                            <Button key={index} action={() => verifyResponse(answer)} shadow={true} text={answer.text} />
                        ))}
                    </div>
                </div>
            </main>
        </div>
    )
}