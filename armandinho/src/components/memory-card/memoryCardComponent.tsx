import { useState } from 'react';
import './memoryCard.css';

interface MemoryCardProps {
  frontImage: string; // imagem do animal
  backImage: string;  // imagem padrão
  onClick?: () => void;
  isFlipped?: boolean; 
}

export default function MemoryCard({ frontImage, backImage, onClick, isFlipped = false }: MemoryCardProps) {
  const [flipped, setFlipped] = useState(false);

  const handleClick = () => {
    setFlipped(!flipped);
    onClick?.();
  };

  return (
    <div className="card" onClick={handleClick}>
      <div className={`card-inner ${flipped || isFlipped ? 'flipped' : ''}`}>
        <div className="card-front">
          <img src={frontImage} alt="Fruta" />
        </div>
        <div className="card-back">
          <img src={backImage} alt="Card back" />
        </div>
      </div>
    </div>
  );
}
