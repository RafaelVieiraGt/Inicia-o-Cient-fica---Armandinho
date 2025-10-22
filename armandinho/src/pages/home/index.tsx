import './home.css'
import hero from '../../assets/armandinho-hero.svg'
import logo from '../../assets/usc 2.svg'
import Backgroud from '../../components/shared/background-layout/bg'
import Button from '../../components/shared/button/btn'
import Container from '../../components/shared/container/container'
import redirect from '../../services/redirectService'

export default function Home() {
    return (
        <main className='main-home'>
            <Backgroud red={true}/>
            <Container >
                <h1 className='h1-home'>Armandinho e seus Amiguinhos</h1>
                <img className='hero' src={hero}/>
                <Button action={() => redirect('/games-hub')} text='Começar' />

                <div className='logo-area' >
                    <img className='logo' src={logo}/>
                </div>
            </Container>
        </main>
    )
}