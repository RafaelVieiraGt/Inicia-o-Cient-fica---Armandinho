import Background from '../shared/background-layout/bg'
import Container from '../shared/container/container'
import letter from '../../assets/letter-a.svg'
import './grammar.css'
import Button from '../shared/button/btn'
import redirect from '../../services/redirectService'

export default function GrammarComponent() {
    return (
        <main className='main-grammar-selector'>
            <Background red={false} />

            <Container>
                <div className="titles" >
                    <h1>Brincando com as Letrinhas!</h1>
                    <h2>Descubra com Armandinho o poder das palavras!</h2>
                </div>

                <img className='letter' src={letter} alt='Letra A com capa de Herói'/>

                <Button action={() => redirect('/grammar-game')} text='Começar'/>
            </Container>
        </main>
    )
}