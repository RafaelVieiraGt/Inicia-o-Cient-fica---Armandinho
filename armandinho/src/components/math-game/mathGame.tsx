import './mathGame.css'
import hero from '../../assets/armandinho-hero.svg'
import Button from '../shared/button/btn'

export default function MathGame() {
    return (
        <main>
            <h1>Que Número é esse?</h1>

            <div className='main-number'>
                <img src={hero}/>
                <h1>3</h1>
                <img src={hero}/>
            </div>

            <div className='options'>
                <Button text='Três'/>
                <Button text='Treze'/>
            </div>
        </main>
    )
}