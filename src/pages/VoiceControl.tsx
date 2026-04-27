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

export function VoiceControl() {
  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      exit="hidden"
      className="p-10 lg:p-16 max-w-7xl mx-auto space-y-24 pb-32"
    >
      <motion.section variants={item} className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#333] pb-6 gap-2">
           <h2 className="text-4xl md:text-5xl font-display font-bold uppercase tracking-tight text-white mb-2">Voice-Enabled Moves</h2>
           <span className="text-xs font-mono text-[#F27D26] tracking-[0.2em] uppercase">NLP_Integration</span>
        </div>
        
        <p className="text-[#AAA] leading-relaxed text-xl md:text-2xl font-light">
          "Most game AIs focus purely on the math. We wanted to focus on the <strong className="text-white">interaction</strong>. Using the Web Speech API, we implemented a custom intent-parser that allows users to play moves naturally."
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mt-16">
            <div className="bg-[#111] p-10 rounded-3xl border border-[#222] aspect-square flex flex-col items-center justify-center relative shadow-2xl overflow-hidden group">
               <div className="absolute inset-0 bg-[#22D3EE]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
               <div className="absolute top-6 right-6 text-[10px] bg-[#22D3EE] text-black px-3 py-1 font-bold uppercase tracking-tighter rounded-full shadow-[0_0_15px_rgba(34,211,238,0.5)] z-10">
                 Voice Active
               </div>
               <div className="w-24 h-24 bg-[#22D3EE]/10 rounded-full flex items-center justify-center animate-pulse mb-8 ring-4 ring-[#22D3EE]/20 relative z-10">
                 <div className="w-12 h-12 bg-[#22D3EE] rounded-full shadow-[0_0_30px_rgba(34,211,238,0.8)]"></div>
               </div>
               <div className="text-center relative z-10">
                  <div className="text-xs font-mono text-[#22D3EE] mb-4 animate-pulse uppercase tracking-[0.2em] font-bold">Listening...</div>
                  <div className="text-3xl font-bold text-white tracking-tight uppercase">"Place piece at D-4"</div>
               </div>
            </div>

            <div className="space-y-12 flex flex-col justify-center">
                <div>
                   <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-[#555] mb-6 font-bold">// INTENT_PARSING</h4>
                   <p className="text-lg text-[#888] leading-relaxed">
                     The system maps natural language onto 64 possible board coordinates. We had to account for phonetic similarities (e.g., "See four" vs "C4").
                   </p>
                </div>
                
                <div className="p-8 bg-[#151517] border-l-4 border-[#F27D26] rounded-r-3xl shadow-xl hover:shadow-[0_0_30px_rgba(242,125,38,0.1)] transition-shadow">
                   <h4 className="text-xs font-mono uppercase text-[#F27D26] mb-4 font-bold tracking-widest">DEV_NOTE: Levenshtein Distance</h4>
                   <p className="text-base text-[#888] italic leading-relaxed">
                     "Phonetic confusion was a major hurdle. We solved this by using a Levenshtein distance matching algorithm against all legal moves, combined with a 'Did you mean?' feedback system."
                   </p>
                </div>
            </div>
        </div>
      </motion.section>

      <motion.section variants={item} className="space-y-8">
         <div className="flex items-end justify-between border-b border-[#333] pb-6">
           <h2 className="text-3xl font-display font-bold uppercase tracking-tight text-white mb-2">Supported Commands</h2>
         </div>
         <div className="flex flex-wrap gap-4">
             {['Move to D4', 'Switch to MCTS', 'What is the score?', 'Undo last move', 'New Game'].map((cmd) => (
               <div key={cmd} className="px-6 py-3 rounded-2xl border border-[#333] bg-[#111] text-sm font-mono text-[#AAA] flex items-center gap-3 hover:border-[#22D3EE] hover:text-[#22D3EE] hover:shadow-[0_0_15px_rgba(34,211,238,0.1)] transition-all cursor-default">
                 {cmd}
               </div>
             ))}
         </div>
      </motion.section>
      <motion.section variants={item} className="space-y-8 mt-16 pt-16 border-t border-[#222]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-6 gap-2">
           <h2 className="text-4xl md:text-5xl font-display font-bold uppercase tracking-tight text-white mb-2">The NLP Translation Pipeline</h2>
           <span className="text-xs font-mono text-[#A78BFA] tracking-[0.2em] uppercase">AUDIO_TO_BIT_MASK</span>
        </div>
        
        <p className="text-[#AAA] leading-relaxed text-xl font-light mb-8">
          A voice command travels through four distinct verification layers before it can mutate the game state. This prevents accidental illegal inputs from failing silently or breaking the board array.
        </p>

        <div className="bg-[#111] rounded-3xl border border-[#222] p-10 shadow-2xl overflow-x-auto">
           <div className="flex items-center min-w-[700px] justify-between text-center gap-4">
              
              {/* Step 1 */}
              <div className="flex-1 space-y-4">
                 <div className="w-16 h-16 mx-auto bg-[#1A1A1A] rounded-2xl flex items-center justify-center border-2 border-[#555] shadow-inner text-white font-bold font-mono">1</div>
                 <h4 className="text-sm font-bold text-white">Browser API</h4>
                 <p className="text-[11px] text-[#888] px-4 font-mono">SpeechRecognition continuous stream captures "SEE FOR"</p>
              </div>

              <div className="w-12 h-0.5 bg-[#444] relative"><div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-2 h-2 rounded-full bg-[#A78BFA]"></div></div>

              {/* Step 2 */}
              <div className="flex-1 space-y-4">
                 <div className="w-16 h-16 mx-auto bg-[#1A1A1A] rounded-2xl flex items-center justify-center border-2 border-[#555] shadow-inner text-white font-bold font-mono">2</div>
                 <h4 className="text-sm font-bold text-white">Regex Sanitization</h4>
                 <p className="text-[11px] text-[#888] px-4 font-mono">Strip non-alphanumeric. "see for" =&gt; "c4"</p>
              </div>

              <div className="w-12 h-0.5 bg-[#444] relative"><div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-2 h-2 rounded-full bg-[#A78BFA]"></div></div>

              {/* Step 3 */}
              <div className="flex-1 space-y-4">
                 <div className="w-16 h-16 mx-auto bg-[#1A1A1A] rounded-2xl flex items-center justify-center border-2 border-[#F27D26] shadow-[0_0_15px_rgba(242,125,38,0.2)] text-[#F27D26] font-bold font-mono">3</div>
                 <h4 className="text-sm font-bold text-white">Levenshtein Scoring</h4>
                 <p className="text-[11px] text-[#888] px-4 font-mono">Match 'c4' against 64 board squares. Confidence score: 0.98.</p>
              </div>

              <div className="w-12 h-0.5 bg-[#444] relative"><div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-2 h-2 rounded-full bg-[#22D3EE]"></div></div>

              {/* Step 4 */}
              <div className="flex-1 space-y-4">
                 <div className="w-16 h-16 mx-auto bg-[#22D3EE]/20 rounded-2xl flex items-center justify-center border-2 border-[#22D3EE] shadow-[0_0_20px_rgba(34,211,238,0.4)] text-[#22D3EE] font-bold font-mono">4</div>
                 <h4 className="text-sm font-bold text-white">State Mutate</h4>
                 <p className="text-[11px] text-[#888] px-4 font-mono">Coord applied. Pieces flipped. Board state transitions.</p>
              </div>

           </div>
        </div>
      </motion.section>

      <motion.section variants={item} className="space-y-8 mt-16 pt-16 border-t border-[#222]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-6 gap-2 border-b border-[#333]">
           <h2 className="text-4xl md:text-5xl font-display font-bold uppercase tracking-tight text-white mb-2">Context-Aware Grammar Overrides</h2>
           <span className="text-xs font-mono text-[#F27D26] tracking-[0.2em] uppercase">CAGO_FILTER_SYSTEM</span>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pt-8">
           <div className="space-y-6">
              <p className="text-[#AAA] leading-relaxed text-lg">
                Raw acoustic recognition models often struggle with homophones and background noise, yielding accuracy rates around 70% for short, isolated utterances like "C4" or "D3".
              </p>
              <p className="text-[#AAA] leading-relaxed text-lg">
                To bridge this gap, our Voice API integrates with the game's actual internal rules engine. By determining which moves are <span className="text-white font-bold">strictly legal</span> prior to parsing the speech, we massively restrict the hypothesis space.
              </p>
              <ul className="space-y-4 font-mono text-sm mt-6">
                 <li className="flex gap-4 p-4 bg-[#111] border border-[#222] rounded-xl hover:border-[#F27D26]/50 transition-colors">
                    <span className="text-[#F27D26]">Input:</span>
                    <span className="text-[#888]">"Before/Be for/D4" (Audio ambiguity)</span>
                 </li>
                 <li className="flex gap-4 p-4 bg-[#111] border border-[#222] rounded-xl hover:border-[#22D3EE]/50 transition-colors">
                    <span className="text-[#22D3EE]">Engine Context:</span>
                    <span className="text-[#888]">Legal moves are: D4, E3, F5</span>
                 </li>
                 <li className="flex gap-4 p-4 bg-[#111] border border-[#222] rounded-xl hover:border-[#A78BFA]/50 transition-colors">
                    <span className="text-[#A78BFA]">Resolution:</span>
                    <span className="text-white font-bold">Hard collapse to D4.</span>
                 </li>
              </ul>
           </div>
           
           <div className="bg-[#111] rounded-3xl border border-[#222] p-8 shadow-xl relative group">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-[#F27D26]/5 to-transparent pointer-events-none rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              
              <h4 className="text-xs font-mono uppercase text-[#555] mb-6 tracking-widest">Acoustic Confidence Thresholds</h4>
              
              <div className="space-y-8 relative z-10">
                 <div>
                    <div className="flex justify-between text-xs font-mono text-[#888] mb-2">
                       <span>Raw "C4" Recognition Match</span>
                       <span className="text-[#FF5F56]">45%</span>
                    </div>
                    <div className="w-full bg-[#1A1A1A] h-2 rounded-full overflow-hidden">
                       <div className="bg-[#FF5F56] h-full w-[45%]" />
                    </div>
                 </div>
                 
                 <div className="flex items-center gap-4 text-xs font-mono text-[#666] justify-center">
                    <span className="border border-[#333] px-3 py-1 rounded bg-[#0A0A0B]">XOR FILTER</span>
                    <span>with</span>
                    <span className="border border-[#333] px-3 py-1 rounded bg-[#0A0A0B]">LEGAL MOVES</span>
                 </div>
                 
                 <div>
                    <div className="flex justify-between text-xs font-mono text-[#888] mb-2">
                       <span>Context-Weighted Match (C4 is legal)</span>
                       <span className="text-[#27C93F] font-bold">98%</span>
                    </div>
                    <div className="w-full bg-[#1A1A1A] h-2 rounded-full overflow-hidden shadow-[0_0_15px_rgba(39,201,63,0.3)]">
                       <div className="bg-[#27C93F] h-full w-[98%]" />
                    </div>
                    <p className="mt-4 text-[11px] text-[#A78BFA] font-mono leading-relaxed bg-[#1A1A1A] p-3 rounded-lg border border-[#A78BFA]/20">
                      If the word resembles a coordinate and that coordinate is the *only* phonetically similar legal move, we auto-correct the utterance instantly, skipping the user-confirmation step to eliminate wait states.
                    </p>
                 </div>
              </div>
           </div>
        </div>
      </motion.section>

      <motion.section variants={item} className="space-y-8 mt-16 pt-16 border-t border-[#222]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-6 gap-2">
           <h2 className="text-4xl md:text-5xl font-display font-bold uppercase tracking-tight text-white mb-2">Continuous Latency Hiding</h2>
           <span className="text-xs font-mono text-[#22D3EE] tracking-[0.2em] uppercase">STREAMING_INTERIM_RESULTS</span>
        </div>
        
        <p className="text-[#AAA] leading-relaxed text-xl font-light">
          Traditional voice assistants wait for the "End of Utterance" (silence) before pinging the NLP server. This introduces a 1.5 - 2 second delay. We utilize the <code className="text-[#22D3EE]">interimResults</code> flag within the Web Speech API to process partial transcripts.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
            <div className="bg-black p-6 rounded-3xl border border-[#333] shadow-lg">
               <div className="w-10 h-10 rounded-full bg-[#22D3EE]/20 flex items-center justify-center text-[#22D3EE] border border-[#22D3EE]/50 mb-4 font-mono font-bold">0ms</div>
               <h4 className="text-sm font-bold text-white mb-2">User Speaks "F..."</h4>
               <p className="text-xs text-[#888] leading-relaxed">Interim result "F" streamed to UI. Engine pre-filters legal moves starting with 'F' (e.g. F4, F5).</p>
            </div>
            <div className="bg-black p-6 rounded-3xl border border-[#333] shadow-lg relative overflow-hidden group">
               <div className="absolute inset-0 bg-[#F27D26]/5 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
               <div className="relative z-10">
                 <div className="w-10 h-10 rounded-full bg-[#F27D26]/20 flex items-center justify-center text-[#F27D26] border border-[#F27D26]/50 mb-4 font-mono font-bold">350ms</div>
                 <h4 className="text-sm font-bold text-white mb-2">User Speaks "...ive"</h4>
                 <p className="text-xs text-[#888] leading-relaxed">Interim result forms "F5". Engine confirms F5 is legal and immediately mutates the board array.</p>
               </div>
            </div>
            <div className="bg-black p-6 rounded-3xl border border-[#333] shadow-lg relative">
               <div className="absolute top-0 right-0 p-4 opacity-10">
                 <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#A78BFA" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
               </div>
               <div className="w-10 h-10 rounded-full bg-[#A78BFA]/20 flex items-center justify-center text-[#A78BFA] border border-[#A78BFA]/50 mb-4 font-mono font-bold">800ms</div>
               <h4 className="text-sm font-bold text-white mb-2">Silence Detected</h4>
               <p className="text-xs text-[#888] leading-relaxed">The browser fires the "End" event, but the move was already executed half a second ago. The user perceives zero latency.</p>
            </div>
        </div>
      </motion.section>

    </motion.div>
  );
}
