import GrammarComponent from "../../components/grammar-selector/grammar-selector";
import Header from "../../components/Header/header";
import MathSelector from "../../components/math-selector/mathSelector";
import MemoryComponent from "../../components/memory-selector/memoryComponent";
import UscFooterComponent from "../../components/usc-footer/uscFooterComponent";
export default function GameSelector() {
    return (
        <div>
            <Header />
            <MathSelector />
            <GrammarComponent />
            <MemoryComponent />
            <UscFooterComponent />
        </div>
    )
}