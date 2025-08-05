import { useEffect, useState } from 'react'
import './bg.css'

interface BgProps {
    image?: string,
    red: boolean
}

export default function Background(props: BgProps) {
    const [hasBackground, setHasBackground] = useState<boolean>(false)

    useEffect(() => {
        if (props.image) {
            setHasBackground(true);
        }
    }, [props.image])

    // Background das areas de menus
    return (
        <>
            <div className={props.red ? 'red' : 'black'}>
            </div>
            <div className={props.red ? 'black' : 'red'}>
                <img src={props.image || ''} className={hasBackground ? 'background' : 'hidden'}></img>
            </div>
            {/* <div className='circle'></div>
            <div className='circle-red'></div>  */}
        </>
    )
}