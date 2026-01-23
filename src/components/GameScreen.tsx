import type { BingoSquareData } from '../types';
import { BingoBoard } from './BingoBoard';

interface GameScreenProps {
  board: BingoSquareData[];
  winningSquareIds: Set<number>;
  hasBingo: boolean;
  onSquareClick: (squareId: number) => void;
  onReset: () => void;
}

export function GameScreen({
  board,
  winningSquareIds,
  hasBingo,
  onSquareClick,
  onReset,
}: GameScreenProps) {
  return (
    <div className="flex flex-col min-h-full bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 relative">
      {/* Background glow elements */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 left-1/3 w-80 h-80 bg-cyan-500 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 right-1/3 w-80 h-80 bg-magenta-500 rounded-full filter blur-3xl"></div>
      </div>

      {/* Header */}
      <header className="flex items-center justify-between p-4 bg-slate-900/80 backdrop-blur border-b-2 border-cyan-500/50 relative z-10" style={{boxShadow: '0 4px 20px rgba(0, 255, 136, 0.1)'}}>
        <button
          onClick={onReset}
          className="text-cyan-400 text-sm px-4 py-2 rounded font-bold uppercase tracking-wider hover:neon-cyan transition-all active:scale-95 hover:text-cyan-300"
          style={{fontFamily: 'Courier Prime, monospace', textShadow: '0 0 8px rgba(0, 255, 136, 0.5)'}}
        >
          ▸ EXIT ▸
        </button>
        <h1 className="font-black text-xl neon-cyan" style={{fontFamily: 'Courier Prime, monospace', letterSpacing: '0.1em'}}>
          SOC OPS
        </h1>
        <div className="w-20"></div>
      </header>

      {/* Instructions */}
      <p className="text-center text-cyan-400 text-xs py-3 px-4 font-mono uppercase tracking-wider relative z-10">
        ▸ ACTIVATE SQUARES TO FIND MATCHES ▸
      </p>

      {/* Bingo indicator */}
      {hasBingo && (
        <div className="bg-gradient-to-r from-magenta-500 to-magenta-600 text-slate-900 text-center py-3 font-black text-sm relative z-10 uppercase tracking-widest" style={{boxShadow: '0 0 30px rgba(255, 0, 110, 0.5)', fontFamily: 'Courier Prime, monospace'}}>
          ▸ 🎉 BINGO DETECTED! 5-LINE VICTORY! 🎉 ▸
        </div>
      )}

      {/* Board */}
      <div className="flex-1 flex items-center justify-center p-4 relative z-10">
        <BingoBoard
          board={board}
          winningSquareIds={winningSquareIds}
          onSquareClick={onSquareClick}
        />
      </div>
    </div>
  );
}
