import { motion } from 'motion/react';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

export function Overview() {
  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      exit="hidden"
      className="p-10 lg:p-16 max-w-7xl mx-auto space-y-24 pb-32"
    >
      <motion.section variants={item} className="space-y-8">
        <div className="flex items-end justify-between border-b border-[#333] pb-6">
          <h2 className="text-4xl md:text-5xl font-display font-bold uppercase tracking-tight text-white mb-2">System Architecture</h2>
          <span className="text-xs font-mono text-[#22D3EE] tracking-[0.2em] hidden sm:block">ARCH_V.3.1</span>
        </div>
        
        <p className="text-[#AAA] leading-relaxed text-xl md:text-2xl font-light">
          Unlike Chess, where piece value is relatively static, Othello (Reversi) is a game of radical state shifts. A single move can flip half the board. This <span className="text-white font-medium">"volatility"</span> makes traditional heuristics difficult and rewards algorithms that can evaluate deep future states accurately.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-10">
          {[
            { title: 'AI Core Layers', desc: 'Plug-and-play architecture supporting 4 distinct search engines.', color: 'border-[#22D3EE]', text: 'text-[#22D3EE]', bgHover: 'hover:bg-[#22D3EE]/5' },
            { title: 'Voice Processor', desc: 'Real-time NLP stream translation to exact board coordinates.', color: 'border-[#F27D26]', text: 'text-[#F27D26]', bgHover: 'hover:bg-[#F27D26]/5' },
            { title: 'Canvas Render', desc: '60FPS WebGL board state visualization with zero DOM jitter.', color: 'border-[#A78BFA]', text: 'text-[#A78BFA]', bgHover: 'hover:bg-[#A78BFA]/5' },
          ].map((feature, i) => (
            <motion.div whileHover={{ y: -5 }} key={i} className={`p-8 bg-[#151517] border-t-4 ${feature.color} flex flex-col gap-6 rounded-b-2xl shadow-xl transition-colors ${feature.bgHover}`}>
              <h3 className="text-xl font-bold text-white tracking-tight uppercase leading-none">{feature.title}</h3>
              <p className="text-base text-[#888] leading-relaxed flex-1">{feature.desc}</p>
              <div className={`text-xs font-mono tracking-widest font-bold ${feature.text} uppercase`}>Module_0{i + 1}</div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <motion.section variants={item} className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#333] pb-6 gap-2">
           <h2 className="text-4xl md:text-5xl font-display font-bold uppercase tracking-tight text-white mb-2">State Representation</h2>
           <span className="text-xs font-mono text-[#555] tracking-[0.2em] uppercase">Memory_Optimization</span>
        </div>
        
        <p className="text-[#AAA] leading-relaxed text-xl md:text-2xl font-light italic border-l-4 border-[#333] pl-8 py-2">
          "The average branching factor of Othello is about 10. For a typical mid-game of 60 turns, the state space is astronomical. Effective AI needs to be more than just "fast"—it needs to be selective. We spent the first three weeks just optimizing the bitboard representation."
        </p>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 pt-8">
          <div className="bg-[#050505] rounded-3xl border border-[#333] p-10 font-mono text-sm leading-relaxed overflow-x-auto shadow-2xl">
            <div className="flex gap-2.5 mb-8">
              <div className="w-3 h-3 rounded-full bg-[#FF5F56]"></div>
              <div className="w-3 h-3 rounded-full bg-[#FFBD2E]"></div>
              <div className="w-3 h-3 rounded-full bg-[#27C93F]"></div>
            </div>
            <pre className="text-[#61AFEF]">
{`// Bitwise board validation
function getFlipped(player: bigint, opponent: bigint, move: bigint) {
  let flipped = 0n;
  for (let dir = 0; dir < 8; dir++) {
    let mask = opponent & BOARD_MASKS[dir];
    // Utilizing Kogg-Stone adder techniques for fast shifts
    let potential = (player << BigInt(dir)) & mask;
    potential |= (potential << BigInt(dir)) & mask;
    // ... search vector logic applying XORs
    flipped |= (potential << BigInt(dir)) & ~player;
  }
  return flipped;
}`}
            </pre>
          </div>

          <div className="bg-[#111] border border-[#222] p-12 aspect-square rounded-3xl max-h-[400px] flex items-center justify-center relative shadow-2xl group overflow-hidden">
               <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#22D3EE10_0%,_transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
               <div className="absolute top-6 right-6 text-xs font-mono uppercase tracking-widest text-[#555] z-10">Bitboard Layout</div>
               <div className="grid grid-cols-4 gap-2 w-full max-w-[280px] relative z-10">
                  <div className="w-14 h-14 bg-[#1A3A34] rounded-lg flex items-center justify-center shadow-inner"><div className="w-10 h-10 bg-white rounded-full shadow-md"></div></div>
                  <div className="w-14 h-14 bg-[#1A3A34] rounded-lg shadow-inner"></div>
                  <div className="w-14 h-14 bg-[#1A3A34] rounded-lg flex items-center justify-center shadow-inner"><div className="w-10 h-10 bg-[#050505] rounded-full border border-[#333] shadow-md"></div></div>
                  <div className="w-14 h-14 bg-[#1A3A34] rounded-lg shadow-inner"></div>
                  <div className="w-14 h-14 bg-[#1A3A34] rounded-lg shadow-inner"></div>
                  <div className="w-14 h-14 bg-[#1A3A34] rounded-lg flex items-center justify-center shadow-inner"><div className="w-10 h-10 bg-[#22D3EE] opacity-20 hover:opacity-80 transition-opacity rounded-full animate-pulse shadow-[0_0_15px_#22D3EE]"></div></div>
                  <div className="w-14 h-14 bg-[#1A3A34] rounded-lg shadow-inner"></div>
                  <div className="w-14 h-14 bg-[#1A3A34] rounded-lg shadow-inner"></div>
               </div>
          </div>
        </div>
      </motion.section>

      <motion.section variants={item} className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#333] pb-6 gap-2">
           <h2 className="text-4xl md:text-5xl font-display font-bold uppercase tracking-tight text-white mb-2">Static Heuristic Weighting</h2>
           <span className="text-xs font-mono text-[#F27D26] tracking-[0.2em] uppercase">EVAL_FUNC_MATRIX</span>
        </div>
        
        <p className="text-[#AAA] leading-relaxed text-lg pb-6">
          Beyond sheer search depth, an engine is only as good as its static evaluation function. We implemented a dynamic weight matrix that shifts based on the game phase. Early game prioritizes mobility and controlling the center 4x4. Mid game heavily penalizes X-squares (squares adjacent to corners) to prevent corner capture. Late game shifts exclusively to disc parity (total piece count).
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
           <div className="bg-[#111] border border-[#222] rounded-3xl p-10 flex flex-col justify-center">
              <h4 className="text-xs font-mono text-[#F27D26] tracking-[0.2em] uppercase mb-8">Phase: Mid-Game Weights</h4>
              <div className="grid grid-cols-4 gap-2 w-full max-w-[280px] mx-auto text-center font-mono text-xs font-bold tabular-nums">
                {/* Simulated weight matrix quadrant */}
                <div className="p-3 bg-[#A78BFA]/20 text-[#A78BFA] border border-[#A78BFA]/30 rounded">120</div>
                <div className="p-3 bg-red-500/20 text-red-400 border border-red-500/30 rounded">-20</div>
                <div className="p-3 bg-[#22D3EE]/20 text-[#22D3EE] border border-[#22D3EE]/30 rounded">20</div>
                <div className="p-3 bg-white/5 text-white/50 border border-white/10 rounded">5</div>
                
                <div className="p-3 bg-red-500/20 text-red-400 border border-red-500/30 rounded">-20</div>
                <div className="p-3 bg-red-500/40 text-red-500 border border-red-500/50 rounded">-40</div>
                <div className="p-3 bg-white/5 text-white/50 border border-white/10 rounded">-5</div>
                <div className="p-3 bg-white/5 text-white/50 border border-white/10 rounded">-5</div>

                <div className="p-3 bg-[#22D3EE]/20 text-[#22D3EE] border border-[#22D3EE]/30 rounded">20</div>
                <div className="p-3 bg-white/5 text-white/50 border border-white/10 rounded">-5</div>
                <div className="p-3 bg-[#22D3EE]/40 text-[#22D3EE] border border-[#22D3EE]/50 rounded">15</div>
                <div className="p-3 bg-white/5 text-white/50 border border-white/10 rounded">3</div>

                <div className="p-3 bg-white/5 text-white/50 border border-white/10 rounded">5</div>
                <div className="p-3 bg-white/5 text-white/50 border border-white/10 rounded">-5</div>
                <div className="p-3 bg-white/5 text-white/50 border border-white/10 rounded">3</div>
                <div className="p-3 bg-white/5 text-white/50 border border-white/10 rounded">3</div>
              </div>
              <p className="text-[#888] text-xs font-mono mt-8 text-center bg-[#151517] p-4 rounded-xl">Notice the severe penalties (-40, -20) near the 120-weight corner to force opponents into making bad territorial concessions.</p>
           </div>
           
           <div className="space-y-6 flex flex-col justify-center">
              <div className="p-8 border-l-4 border-[#22D3EE] bg-[#22D3EE]/5 rounded-r-2xl">
                 <h4 className="text-xl font-bold text-white mb-2">Mobility is King</h4>
                 <p className="text-[#888] leading-relaxed text-sm">
                   A common beginner mistake in Othello is maximizing piece count early. The true goal of the midgame is <strong>move starvation</strong>. By limiting the opponent's legal moves (their mobility), you force them to play into hazardous squares (like the C-squares or X-squares).
                 </p>
              </div>
              <div className="p-8 border-l-4 border-[#A78BFA] bg-[#A78BFA]/5 rounded-r-2xl">
                 <h4 className="text-xl font-bold text-white mb-2">Parity vs Frontiers</h4>
                 <p className="text-[#888] leading-relaxed text-sm">
                   Pieces on the edge of the cluster (frontier pieces) represent vulnerability. The evaluation function actively penalizes a player for having too many frontier discs, rewarding solid, internal disc walls that cannot be flanked easily.
                 </p>
              </div>
           </div>
        </div>
      </motion.section>
    </motion.div>
  );
}
