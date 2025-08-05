import "./btn.css"

interface ButtonProps {
    text: string,
    shadow?: boolean
    action: () => void
}

export default function Button(props: ButtonProps) {
    return (
        <div  className='button-area' >
            <button id={props.shadow ? 'shadow': ''} onClick={props.action}>{props.text}</button>
        </div>
    )
}