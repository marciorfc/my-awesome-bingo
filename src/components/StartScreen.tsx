interface StartScreenProps {
  onStart: () => void;
}

export function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-full p-6 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
      {/* Animated background glow */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-magenta-500 rounded-full filter blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="text-center max-w-sm relative z-10">
        <h1 className="text-6xl font-black mb-3 neon-cyan animate-[neon-glow_3s_ease-in-out_infinite]" style={{fontFamily: 'Courier Prime, monospace', letterSpacing: '0.1em'}}>
          SOC OPS
        </h1>
        <div className="text-2xl neon-magenta mb-8 font-bold" style={{fontFamily: 'Courier Prime, monospace', letterSpacing: '0.05em'}}>
          ▸ CYBERPUNK BINGO ▸
        </div>
        
        <div className="bg-slate-900/60 backdrop-blur border-2 border-neon-cyan rounded-lg p-6 mb-8 shadow-lg" style={{boxShadow: '0 0 20px rgba(0, 255, 136, 0.3), inset 0 0 20px rgba(0, 255, 136, 0.05)'}}>
          <h2 className="font-black text-lg neon-blue mb-4 uppercase tracking-widest">PROTOCOL</h2>
          <ul className="text-left text-cyan-300 text-sm space-y-3 font-medium">
            <li className="flex items-start">
              <span className="neon-cyan mr-3 font-bold">→</span>
              <span>SCAN for humans matching queries</span>
            </li>
            <li className="flex items-start">
              <span className="neon-cyan mr-3 font-bold">→</span>
              <span>ACTIVATE target squares</span>
            </li>
            <li className="flex items-start">
              <span className="neon-cyan mr-3 font-bold">→</span>
              <span>EXECUTE 5-line victory pattern</span>
            </li>
          </ul>
        </div>

        <button
          onClick={onStart}
          className="w-full bg-gradient-to-r from-cyan-500 to-cyan-400 text-slate-900 font-black py-4 px-8 rounded-lg text-lg uppercase tracking-widest glow-button hover:from-cyan-400 hover:to-cyan-300 transition-all duration-300 transform hover:scale-105"
          style={{fontFamily: 'Courier Prime, monospace'}}
        >
          ▸ INITIATE ▸
        </button>
      </div>
    </div>
  );
}
