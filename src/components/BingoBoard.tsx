import type { BingoSquareData } from '../types';
import { BingoSquare } from './BingoSquare';

interface BingoBoardProps {
  board: BingoSquareData[];
  winningSquareIds: Set<number>;
  onSquareClick: (squareId: number) => void;
}

export function BingoBoard({ board, winningSquareIds, onSquareClick }: BingoBoardProps) {
  return (
    <div 
      className="grid grid-cols-5 gap-2 w-full max-w-sm mx-auto aspect-square p-4 rounded-lg border-2 border-cyan-500/50 bg-slate-900/40 backdrop-blur"
      style={{
        boxShadow: '0 0 30px rgba(0, 255, 136, 0.2), inset 0 0 30px rgba(0, 255, 136, 0.05)',
        animation: 'grid-fade-in 0.6s ease-out'
      }}
    >
      {board.map((square, index) => (
        <div
          key={square.id}
          style={{
            animation: `square-pop 0.4s ease-out ${index * 30}ms backwards`
          }}
        >
          <BingoSquare
            square={square}
            isWinning={winningSquareIds.has(square.id)}
            onClick={() => onSquareClick(square.id)}
          />
        </div>
      ))}
    </div>
  );
}
