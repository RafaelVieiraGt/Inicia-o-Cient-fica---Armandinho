import "./btn.css"

export const ButtonSize = {
    SM: "small",
    NORMAL: "normal"
} as const

export type ButtonSize = typeof ButtonSize[keyof typeof ButtonSize];

interface ButtonProps {
    text: string,
    shadow?: boolean,
    size?: ButtonSize
    action: () => void
}

export default function Button(props: ButtonProps) {
    return (
        <div  className='button-area' >
            <button className={props.size ? props.size : ButtonSize.NORMAL} id={props.shadow ? 'shadow': ''} onClick={props.action}>{props.text}</button>
        </div>
    )
}