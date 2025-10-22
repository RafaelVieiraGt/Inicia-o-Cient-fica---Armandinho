import './modal.css'
import image from '../../../assets/teacher.svg'
import Button from '../button/btn'

interface ModalProps {
    title: string,
    subTitle: string,
    onClose: () => void
}

export default function ModalComponent(props: ModalProps) {
    return (
        <div className='modalOverlay'>
            <section className='section-modal'>
                <h1>{props.title}</h1>
                <img alt='Imagem de Armandinho professor' src={image} />
                <h2>{props.subTitle}</h2>
                <Button text='Continuar' action={props.onClose}></Button>
            </section>
        </div>
    )
}