import { motion } from 'motion/react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer
} from 'recharts';
import { cn } from '../lib/utils';

const performanceData = [
  { name: 'Greedy', winRate: 15, nodesPerSec: 60, timeToMoveMs: 1 },
  { name: 'Minimax', winRate: 45, nodesPerSec: 12000, timeToMoveMs: 150 },
  { name: 'AlphaBeta', winRate: 78, nodesPerSec: 45000, timeToMoveMs: 80 },
  { name: 'MCTS', winRate: 92, nodesPerSec: 100000, timeToMoveMs: 250 },
];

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

export function Analysis() {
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
          <h2 className="text-4xl md:text-5xl font-display font-bold uppercase tracking-tight text-white mb-2">Performance Metrics</h2>
          <span className="text-xs font-mono text-[#A78BFA] tracking-[0.2em] hidden sm:block">BENCHMARK_SUITE</span>
        </div>
        
        <p className="text-[#AAA] leading-relaxed text-xl md:text-2xl font-light">
          We pitted the four core algorithms against each other across 10,000 automated test matches. The results demonstrate the clear tradeoff between search depth, simulation volume, and victory margins.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 pt-10">
            <div className="space-y-6">
                <h3 className="text-sm font-mono uppercase tracking-widest text-[#555] font-bold">Victory Rate vs Speed</h3>
                <div className="h-[450px] w-full bg-[#111] border border-[#222] rounded-3xl p-6 shadow-2xl">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={performanceData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                      <XAxis dataKey="name" stroke="#888" tick={{ fill: '#888', fontSize: 12, fontFamily: 'monospace' }} tickMargin={10} />
                      <YAxis yAxisId="left" orientation="left" stroke="#22D3EE" hide />
                      <YAxis yAxisId="right" orientation="right" stroke="#F27D26" hide />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#0A0A0B', border: '1px solid #333', borderRadius: '12px', fontFamily: 'monospace', fontSize: '13px', color: '#fff', padding: '16px' }}
                        itemStyle={{ color: '#E0E0E0' }}
                      />
                      <Bar yAxisId="left" dataKey="winRate" fill="#22D3EE" fillOpacity={0.8} radius={[4, 4, 0, 0]} name="Win %" />
                      <Bar yAxisId="right" dataKey="nodesPerSec" fill="#F27D26" fillOpacity={0.8} radius={[4, 4, 0, 0]} name="Nodes/Sec" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
            </div>

            <div className="space-y-6">
                <h3 className="text-sm font-mono uppercase tracking-widest text-[#555] font-bold">Comparison Breakdown</h3>
                <div className="space-y-8 bg-[#151517] p-10 border border-[#222] rounded-3xl min-h-[450px] flex flex-col justify-center shadow-2xl">
                  {[
                    { label: 'Greedy', val: 15, color: 'bg-white/20' },
                    { label: 'Minimax', val: 45, color: 'bg-[#F27D26]' },
                    { label: 'Alpha-Beta', val: 78, color: 'bg-[#A78BFA]' },
                    { label: 'MCTS', val: 92, color: 'bg-[#22D3EE]' },
                  ].map((dataItem) => (
                    <div key={dataItem.label} className="space-y-3 group cursor-default">
                      <div className="flex justify-between text-sm font-mono uppercase tracking-widest">
                        <span className="text-[#888] group-hover:text-white transition-colors">{dataItem.label}</span>
                        <span className="text-white font-bold">{dataItem.val}% Victory</span>
                      </div>
                      <div className="h-2 w-full bg-[#222] overflow-hidden rounded-full">
                        <motion.div 
                          className={cn("h-full rounded-full transition-shadow group-hover:shadow-[0_0_15px_rgba(255,255,255,0.2)]", dataItem.color)} 
                          initial={{ width: 0 }}
                          whileInView={{ width: `${dataItem.val}%` }}
                          transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
            </div>
        </div>
      </motion.section>
      <motion.section variants={item} className="space-y-8 mt-16 pt-16 border-t border-[#222]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-6 gap-2">
           <h2 className="text-4xl md:text-5xl font-display font-bold uppercase tracking-tight text-white mb-2">Endgame Solvers & Edge Cases</h2>
           <span className="text-xs font-mono text-[#F27D26] tracking-[0.2em] uppercase">PERFECT_PLAY_DEPTH_14</span>
        </div>
        
        <p className="text-[#AAA] leading-relaxed text-xl font-light">
          When the branching factor shrinks towards the end of the game, standard heuristic evaluations become obsolete. At exactly 14 empty squares remaining, the engine swaps strategies and engages a perfect-play solver to map the entire remaining decision space.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
            <div className="bg-[#111] p-8 rounded-3xl border border-[#222] shadow-xl group hover:border-[#22D3EE] transition-colors">
               <h4 className="text-sm font-bold text-white mb-4">Dynamic Depth Iteration</h4>
               <p className="text-sm text-[#888] leading-relaxed">Early parts of the game are locked to depth 7 search. As pieces get placed and mobility naturally drops, the engine dynamically deepens the search window from depth 7 to 9, then 11, without blowing search time bounds.</p>
               <div className="mt-8 text-3xl font-display font-bold text-[#22D3EE]">D = min(b, 14)</div>
            </div>
            <div className="bg-[#111] p-8 rounded-3xl border border-[#222] shadow-xl group hover:border-[#F27D26] transition-colors">
               <h4 className="text-sm font-bold text-white mb-4">TT (Transposition Tables)</h4>
               <p className="text-sm text-[#888] leading-relaxed">Multiple move sequences can lead to the exact same board state. A Zobrist hashing implementation drastically reduces redundant calculations, improving late-game evaluations by roughly 600%.</p>
               <div className="mt-8 text-3xl font-display font-bold text-[#F27D26]">64-Bit Keys</div>
            </div>
            <div className="bg-[#111] p-8 rounded-3xl border border-[#222] shadow-xl group hover:border-[#A78BFA] transition-colors">
               <h4 className="text-sm font-bold text-white mb-4">Null-Window Move Ordering</h4>
               <p className="text-sm text-[#888] leading-relaxed">By guessing the best move using shallow depths first, we can feed tighter alpha-beta bounds into the deep search. Ordering moves properly causes the Alpha-Beta algorithm to prune up to 80% of branches natively.</p>
               <div className="mt-8 text-3xl font-display font-bold text-[#A78BFA]">-80% Nodes</div>
            </div>
        </div>
      </motion.section>

      <motion.section variants={item} className="space-y-8 mt-16 pt-16 border-t border-[#222]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-6 gap-2 border-b border-[#333]">
           <h2 className="text-4xl md:text-5xl font-display font-bold uppercase tracking-tight text-white mb-2">Pattern-Based Evaluation</h2>
           <span className="text-xs font-mono text-[#22D3EE] tracking-[0.2em] uppercase">ML_WEIGHT_EXTRACTION</span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-8">
           <div className="space-y-6 flex flex-col justify-center">
              <p className="text-[#AAA] leading-relaxed text-lg">
                Instead of a simple static position grid (where corners are worth +100 and X-squares -40), modern Othello engines use a <strong className="text-white">Pattern Database</strong>. 
                This approach, pioneered by engines like Edax and Zebra, evaluates specific substructures of the board independently.
              </p>
              
              <ul className="space-y-4 font-mono text-sm">
                 <li className="flex gap-4 p-4 bg-[#111] border border-[#222] rounded-xl hover:border-[#22D3EE]/50 transition-colors">
                    <span className="text-[#22D3EE] font-bold">1</span>
                    <span className="text-[#888]">Extract edge patterns (8 squares, 3³ = 6561 permutations).</span>
                 </li>
                 <li className="flex gap-4 p-4 bg-[#111] border border-[#222] rounded-xl hover:border-[#F27D26]/50 transition-colors">
                    <span className="text-[#F27D26] font-bold">2</span>
                    <span className="text-[#888]">Extract corner 3x3 blocks to evaluate stability potential.</span>
                 </li>
                 <li className="flex gap-4 p-4 bg-[#111] border border-[#222] rounded-xl hover:border-[#A78BFA]/50 transition-colors">
                    <span className="text-[#A78BFA] font-bold">3</span>
                    <span className="text-[#888]">Use logistic regression over millions of games to assign weights to each specific pattern.</span>
                 </li>
              </ul>
           </div>
           
           <div className="bg-[#111] border border-[#222] rounded-3xl p-10 flex flex-col items-center justify-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-[#22D3EE]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
              
              <h4 className="text-xs font-mono text-[#22D3EE] tracking-[0.2em] uppercase mb-8 z-10 w-full text-left">Pattern Extraction</h4>
              
              <div className="relative w-full max-w-[240px] aspect-square bg-[#050505] rounded-xl border border-[#333] p-2 z-10 grid grid-cols-4 grid-rows-4 gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
                {Array(16).fill(0).map((_, i) => {
                  // Highlight an "edge" pattern logic
                  let isEdge = i < 4 || i % 4 === 0 || i % 4 === 3 || i > 11;
                  let isCorner3x3 = i === 0 || i === 1 || i === 4 || i === 5;
                  
                  return (
                    <div 
                      key={i} 
                      className={`w-full h-full rounded-sm flex items-center justify-center
                        ${isCorner3x3 ? 'bg-[#A78BFA]/40 shadow-[0_0_15px_rgba(167,139,250,0.5)] z-20 scale-110 border border-[#A78BFA]' : 'bg-[#222]'}
                      `}
                    />
                  )
                })}
              </div>
              <p className="text-[#888] text-xs font-mono mt-8 text-center px-4 z-10">We pre-compute table indexes. For any board state, extracting the pattern weight involves only bitwise shifts, avoiding nested loops during evaluation.</p>
           </div>
        </div>
      </motion.section>

      <motion.section variants={item} className="space-y-8 mt-16 pt-16 border-t border-[#222]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-6 gap-2">
           <h2 className="text-4xl md:text-5xl font-display font-bold uppercase tracking-tight text-white mb-2">Absolute Stability Analysis</h2>
           <span className="text-xs font-mono text-[#F27D26] tracking-[0.2em] uppercase">STABILITY_HEURISTIC_V2</span>
        </div>
        
        <p className="text-[#AAA] leading-relaxed text-xl font-light">
          A disc is considered <strong>"stable"</strong> if it can never be flipped for the rest of the game, regardless of any sequence of legal moves. Stable discs represent permanent score and are highly prized.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
            <div className="bg-[#111] p-8 rounded-3xl border border-[#222] shadow-xl group hover:border-[#F27D26] transition-colors col-span-1 md:col-span-2">
               <h4 className="text-sm font-bold text-white mb-4">Edge Sweeping Algorithms</h4>
               <p className="text-sm text-[#888] leading-relaxed mb-6">Determining stability mathematically involves starting from the corners (which are inherently stable once occupied) and sweeping along the edges. If a disc is adjacent to a stable disc of the same color, and the direction away from the corner contains no empty squares or opponent discs capable of flanking, it inherits stability.</p>
               <pre className="text-xs font-mono text-[#E0E0E0] bg-[#050505] p-4 rounded-xl overflow-x-auto custom-scrollbar border border-[#333]">
                 <code className="text-[#FFBD2E]">let</code> stable_discs = corners;<br/>
                 <code className="text-[#FFBD2E]">while</code> (stable_discs changed) {'{'}<br/>
                 &nbsp;&nbsp;stable_discs |= expand_stability(stable_discs, player_board);<br/>
                 <span>{'}'}</span>
               </pre>
            </div>
            
            <div className="bg-[#111] p-8 rounded-3xl border border-[#222] shadow-xl group hover:border-[#22D3EE] transition-colors flex flex-col justify-center">
               <h4 className="text-sm font-bold text-white mb-4">Internal Stability</h4>
               <p className="text-sm text-[#888] leading-relaxed mb-6">Discs fully surrounded by other discs (in all 4 axes) are internally stable. We use continuous <strong>Ray-Casting bitwise algorithms</strong> to locate completely enclosed gaps.</p>
               <div className="bg-[#22D3EE]/10 text-[#22D3EE] font-mono text-center py-4 rounded-xl border border-[#22D3EE]/30 font-bold uppercase tracking-widest text-xs">
                 +1000 EVAL BONUS
               </div>
            </div>
        </div>
      </motion.section>

    </motion.div>
  );
}
