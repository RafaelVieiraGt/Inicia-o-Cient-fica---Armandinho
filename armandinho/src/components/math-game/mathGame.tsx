import './mathGame.css'
import hero from '../../assets/armandinho-hero.svg'
import Button from '../shared/button/btn'
import { useEffect, useState } from 'react'
import { type NumberQuestion, type NumberQuestionDTO } from '../../model/NumberQuestion'
import get from '../../services/apiService'
import shuffleInPlace from '../../utils/arrayUtils'
import type { Answer } from '../../model/GrammarQuestion'
import { SpeakerService } from '../../services/speakerService'
import ModalComponent from '../shared/modal/modal'
import Header from '../Header/header'

export default function MathGame() {
    const url: string = "number-game/generate";
    const speakerService = new SpeakerService();

    const [questionIndex, setQuestionIndex] = useState<number>(0);
    const [questions, setQuestions] = useState<NumberQuestion[]>();
    const [currentQuestion, setCurrentQuestion] = useState<NumberQuestionDTO>();
    const [isCorrect, setIsCorrect] = useState<boolean>();
    const [loading, setLoading] = useState<boolean>(true);
    const [showModal, setShowModal] = useState<boolean>(false);

    const [modalTitle, setModalTitle] = useState<string>('');
    const [modalSubtitle, setModalSubtitle] = useState<string>('');

    useEffect(() => {
        async function fetchMathGame() {
            try {
                setLoading(true);
                const response: NumberQuestion[] = await get<NumberQuestion[]>(url);
                setQuestions(response);
                nextQuestion(response);
            } catch {
                console.error("erro ao carregar as questões");
            } finally {
                setLoading(false);
            }
        }

        fetchMathGame();
    }, [])

    function nextQuestion(questions: NumberQuestion[]): void {
        if (questions) {
            const currentQuestion: NumberQuestionDTO = buildCurrentQuestion(questions[questionIndex]);


            // Embaralha respostas
            shuffleInPlace(currentQuestion.answers);

            setCurrentQuestion(currentQuestion);
            setQuestionIndex(questionIndex + 1);
        }
    }

    function buildCurrentQuestion(question: NumberQuestion): NumberQuestionDTO {
        return {
            number: question.number,
            answers: [
                { text: question.correctAnswer, isCorrect: true },
                { text: question.wrongAnswer, isCorrect: false },
            ]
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
            <main className='container-math-game'>
                {showModal ? (
                    <ModalComponent onClose={() => toggleModal()} title={modalTitle} subTitle={modalSubtitle}></ModalComponent>
                ) : (<div></div>)}
                <h1>Que Número é esse?</h1>

                <div className='main-number'>
                    <img src={hero} />
                    <h1>{currentQuestion?.number}</h1>
                    <img src={hero} />
                </div>

                <div className='options'>
                    {currentQuestion?.answers.map((answer, index) => (
                        <Button key={index} text={answer.text} action={() => verifyResponse(answer)} shadow={true} />
                    ))}
                </div>
            </main>
        </div>
    )
}