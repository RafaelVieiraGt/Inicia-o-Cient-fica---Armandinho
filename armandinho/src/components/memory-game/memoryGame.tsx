import './memoryGame.css'
import image from '../../assets/memoryAsset.svg'

export default function MemoryGame() {
    return (
        <main>
            <h1>Jogo da Memória</h1>

            <div className='progress-container'>
                <img src={image} alt='imagem ilustrativa'/>
                <h1>Nível 3</h1>
            </div>

            <div className='game-container'>

            </div>

            <footer>

            </footer>
        </main>
    )
}