import './usc.css'
import usc from '../../assets/usc 2.svg'

export default function UscFooterComponent() {
    return (
        <main className='footer'>
            <img className='usc-logo' src={usc} alt='Unisagrado Logo' />
        </main>
    )
}