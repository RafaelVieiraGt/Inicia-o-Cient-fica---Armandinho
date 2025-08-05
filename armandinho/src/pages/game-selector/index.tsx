import GrammarComponent from "../../components/grammar-selector/grammar-selector";
import MathSelector from "../../components/math-selector/mathSelector";
import MemoryComponent from "../../components/memory-selector/memoryComponent";
import UscFooterComponent from "../../components/usc-footer/uscFooterComponent";
export default function GameSelector() {
    return (
        <div>
            <MathSelector />
            <GrammarComponent />
            <MemoryComponent />
            <UscFooterComponent />
        </div>
    )
}