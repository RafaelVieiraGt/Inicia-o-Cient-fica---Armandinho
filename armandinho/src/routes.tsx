import { Route, Routes } from "react-router-dom";
import Home from "./pages/home";
import GameSelector from "./pages/game-selector";
import MathGame from "./components/math-game/mathGame";
import GrammarGame from "./components/grammar-game/grammarGame";
import MemoryGame from "./components/memory-game/memoryGame";

export default function Router() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/games-hub" element={<GameSelector />} />
            <Route path="/math-game" element={<MathGame />} />
            <Route path="/grammar-game" element={<GrammarGame />} />
            <Route path="/memory-game" element={<MemoryGame />} />
        </Routes>
    )
}