interface BingoModalProps {
  onDismiss: () => void;
}

export function BingoModal({ onDismiss }: BingoModalProps) {
  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur flex items-center justify-center p-4 z-50" style={{boxShadow: 'inset 0 0 60px rgba(255, 0, 110, 0.2)'}}>
      <div 
        className="bg-gradient-to-br from-slate-900 to-slate-950 rounded-lg p-8 max-w-xs w-full text-center border-2 border-magenta-500"
        style={{
          boxShadow: '0 0 40px rgba(255, 0, 110, 0.6), 0 0 80px rgba(255, 0, 110, 0.3), inset 0 0 40px rgba(255, 0, 110, 0.1)',
          animation: 'grid-fade-in 0.5s ease-out'
        }}
      >
        <div className="text-6xl mb-4 animate-bounce">🎉</div>
        <h2 className="text-4xl font-black neon-magenta mb-2 uppercase tracking-widest" style={{fontFamily: 'Courier Prime, monospace', animation: 'neon-glow-magenta 2s ease-in-out infinite'}}>
          BINGO!
        </h2>
        <p className="text-cyan-300 mb-8 font-mono text-sm uppercase tracking-wider">
          ▸ 5-LINE VICTORY PROTOCOL COMPLETE ▸
        </p>
        
        <button
          onClick={onDismiss}
          className="w-full bg-gradient-to-r from-cyan-500 to-cyan-400 text-slate-900 font-black py-3 px-6 rounded-lg uppercase tracking-widest glow-button hover:from-cyan-400 hover:to-cyan-300 transition-all duration-300 transform hover:scale-105"
          style={{fontFamily: 'Courier Prime, monospace'}}
        >
          ▸ CONTINUE ▸
        </button>
      </div>
    </div>
  );
}
