import './grammarGame.css'
import macaTeste from '../../assets/grammar-fruits/maca.svg'
import Button from '../shared/button/btn'

export default function GrammarGame() {
    return(
        <main>
            <h1>Ajude Armandinho a escolher a palavra correta!</h1>

            <div className='main-card'>
                <h2>Escute com atenção 🔊</h2>
                <img src={macaTeste} />
                <div className='btn-area' >
                    <Button shadow={true} text='maçã' />
                    <Button shadow={true} text='maca' />
                </div>
            </div>
        </main>
    )
}