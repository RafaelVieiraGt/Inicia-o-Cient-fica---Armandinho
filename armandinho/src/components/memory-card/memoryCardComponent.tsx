import './memoryCard.css';

interface MemoryCardProps {
  frontImage: string;
  backImage: string; 
  onClick: () => void;
  isFlipped: boolean;
}

// Removido o estado local 'flipped'
export default function MemoryCardComponent({ frontImage, backImage, onClick, isFlipped }: MemoryCardProps) {

  // O handleClick agora apenas repassa o clique para o pai
  const handleClick = () => {
    // O card só deve ser clicável se não estiver virado
    if (!isFlipped) {
      onClick();
    }
  };

  return (
    <div className="card" onClick={handleClick}>
      {/* A classe 'flipped' é controlada 100% pela prop 'isFlipped' vinda do pai
      */}
      <div className={`card-inner ${isFlipped ? 'flipped' : ''}`}>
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