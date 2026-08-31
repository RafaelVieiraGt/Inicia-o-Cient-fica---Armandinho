import redirect from "../../services/redirectService";
import Button, { ButtonSize } from "../shared/button/btn";
import './header.css'

export default function Header() {

    function handleBackHome() {
        redirect('/');
    }

    return(
        <header className="header-container">
            <div className="header-btn-area">
             <Button size={ButtonSize.SM} text="Sair" action={() => handleBackHome()}/>
            </div>
        </header>
    )
}