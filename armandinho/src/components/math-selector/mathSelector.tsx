import Background from "../shared/background-layout/bg";
import mathHero from "../../assets/math-hero.svg"
import Container from "../shared/container/container";
import "./mathSelector.css"
import Button from "../shared/button/btn";
import contas from "../../assets/contas-bg.svg"
import redirect from "../../services/redirectService";

export default function MathSelector() {
    return (
        <main className="main-math-selector">
            <Background red={true} image={contas} />

            <Container>
                <div className="titles-math-selector" >
                    <h1>Brincando com números!</h1>
                    <h2>Vamos juntos bricar com a magia dos números</h2>
                </div>
                <img className="hero" src={mathHero} alt="Armandinho matemático" />
                <Button action={() => redirect('/math-game')} text="Começar" />
            </Container>
        </main>
    )
}