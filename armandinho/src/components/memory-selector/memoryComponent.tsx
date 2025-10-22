import Background from '../shared/background-layout/bg'
import Container from '../shared/container/container'
import teacher from '../../assets/teacher.svg'
import './memory.css'
import contas from '../../assets/contas-bg.svg'
import Button from '../shared/button/btn'
import redirect from '../../services/redirectService'

export default function MemoryComponent() {
    return (
        <main className='main-memory-selector'>
            <Background red={true} image={contas}/>

            <Container>
                <div className="titles-memory-selector" >
                    <h1>Jogo da memória!</h1>
                    <h2>Vamos ajudar Armandinho juntando os pares!</h2>
                </div>

                <img className='teacher' src={teacher} alt='Armandinho professor'/>

                <Button action={() => redirect('/memory-game')} text='Começar' />
            </Container>
        </main>
    )
}