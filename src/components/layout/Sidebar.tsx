import { motion } from "motion/react";

export function Sidebar() {
  return (
    <aside className="w-[320px] lg:w-[380px] xl:w-[420px] border-r border-[#222] flex flex-col shrink-0 h-full hidden md:flex bg-[#0A0A0B] z-10 relative overflow-hidden">
      {/* Background grids/glows */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxwYXRoIGQ9Ik0wIDBoNDB2NDBIMHoiIGZpbGw9Im5vbmUiIC8+CjxwYXRoIGQ9Ik0zOSAzOS41SDAiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAyKSIgc3Ryb2tlLXdpZHRoPSIxIiAvPgo8cGF0aCBkPSJNMzkuNSAzOVYwIiBzdHJva2U9InJnYmEoMjU1LDI1NSwyNTUsMC4wMikiIHN0cm9rZS13aWR0aD0iMSIgLz4KPC9zdmc+')] pointer-events-none" />

      <motion.div
        animate={{ 
          opacity: [0.1, 0.35, 0.1],
          y: ['-20%', '15%', '-20%'],
          x: ['-10%', '5%', '-10%'],
          scale: [1, 1.2, 1]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        className="absolute -top-[20%] left-[-10%] w-[150%] h-[100%] bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-[#22D3EE]/20 via-[#A78BFA]/10 to-transparent pointer-events-none"
      />
      
      <motion.div
        animate={{ 
          opacity: [0.05, 0.2, 0.05],
          y: ['10%', '-30%', '10%'],
          x: ['10%', '-10%', '10%']
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-[0%] right-[-10%] w-[120%] h-[80%] bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-[#F27D26]/10 via-[#22D3EE]/5 to-transparent pointer-events-none"
      />

      <div className="p-8 xl:p-10 relative z-10 h-full overflow-y-auto custom-scrollbar flex flex-col">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8 flex-none"
        >
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22D3EE] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#22D3EE]"></span>
              </span>
              <p className="text-[#22D3EE] font-mono text-[10px] uppercase tracking-[0.3em] font-bold">
                System_Online
              </p>
            </div>

            <h1 className="text-5xl lg:text-6xl font-display font-extrabold leading-[0.9] tracking-tighter text-white mb-6">
              OTHELLO
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#22D3EE] to-[#A78BFA]">
                ENGINE
              </span>
            </h1>

            <p className="text-sm xl:text-base text-[#AAA] leading-relaxed font-light">
              High-performance heuristic core translating natural voice commands
              into optimal game-state transitions via multi-layered algorithms.
            </p>
          </div>

          <div className="pt-6 border-t border-[#222]">
            <h4 className="text-[10px] font-bold text-[#555] uppercase tracking-[0.2em] font-mono mb-4">
              Core_Architecture
            </h4>
            <div className="grid grid-cols-2 gap-3 font-mono text-[10px] xl:text-xs">
              {[
                {
                  name: "REACT_19",
                  border: "border-[#22D3EE]/30",
                  text: "text-[#22D3EE]",
                  bg: "bg-[#22D3EE]/5",
                },
                {
                  name: "API_VOICE",
                  border: "border-[#F27D26]/30",
                  text: "text-[#F27D26]",
                  bg: "bg-[#F27D26]/5",
                },
                {
                  name: "MOTION",
                  border: "border-[#A78BFA]/30",
                  text: "text-[#A78BFA]",
                  bg: "bg-[#A78BFA]/5",
                },
                {
                  name: "BITBOARDS",
                  border: "border-white/20",
                  text: "text-white",
                  bg: "bg-white/5",
                },
              ].map((tech, i) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className={`py-3 px-2 ${tech.bg} border ${tech.border} rounded-xl flex items-center justify-center text-center shadow-lg ${tech.text} font-bold cursor-default backdrop-blur-sm transition-colors hover:bg-opacity-20`}
                >
                  {tech.name}
                </motion.div>
              ))}
            </div>
          </div>
          
          <div className="pt-6 border-t border-[#222]">
            <h4 className="text-[10px] font-bold text-[#555] uppercase tracking-[0.2em] font-mono mb-4">
              Engine_Specifications
            </h4>
            <ul className="space-y-4 font-mono text-[10px] xl:text-xs text-[#888]">
              <li className="flex justify-between items-center group">
                <span className="group-hover:text-white transition-colors">EVALUATION_FNC</span> 
                <span className="text-[#22D3EE] font-bold border border-[#22D3EE]/30 px-2 py-1 rounded bg-[#22D3EE]/5">PATTERN_BASE</span>
              </li>
              <li className="flex justify-between items-center group">
                <span className="group-hover:text-white transition-colors">TRANSP_TABLE</span> 
                <span className="text-white font-bold border border-white/20 px-2 py-1 rounded bg-white/5">64-BIT ZOBRIST</span>
              </li>
              <li className="flex justify-between items-center group">
                <span className="group-hover:text-white transition-colors">ROOT_SEARCH</span> 
                <span className="text-[#F27D26] font-bold border border-[#F27D26]/30 px-2 py-1 rounded bg-[#F27D26]/5">ITER_DEEPENING</span>
              </li>
              <li className="flex justify-between items-center group">
                <span className="group-hover:text-white transition-colors">CONCURRENCY</span> 
                <span className="text-[#A78BFA] font-bold border border-[#A78BFA]/30 px-2 py-1 rounded bg-[#A78BFA]/5">LAZY_SMP</span>
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Dynamic Telemetry Widget */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-[30vh] pt-6 pb-8 flex-none"
        >
          <div className="bg-[#050505] border border-[#222] rounded-3xl p-6 relative overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#22D3EE]/10 to-transparent opacity-50" />

            <div className="relative z-10">
              <h4 className="text-[10px] font-mono uppercase text-[#666] tracking-[0.2em] mb-6 flex justify-between items-center">
                <span>Live_Telemetry</span>
                <span className="text-[#27C93F] flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 bg-[#27C93F] rounded-full animate-pulse" />
                  14ms
                </span>
              </h4>

              <div className="space-y-5">
                <div>
                  <div className="flex justify-between text-[11px] font-mono mb-2 text-[#888]">
                    <span>Search_Depth</span>
                    <span className="text-white font-bold tracking-widest">
                      PLY_14
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-[#1A1A1A] rounded-full overflow-hidden shadow-inner">
                    <motion.div
                      className="h-full bg-gradient-to-r from-[#22D3EE] to-[#A78BFA]"
                      initial={{ width: "0%" }}
                      whileInView={{ width: "85%" }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 1.5,
                        delay: 0.5,
                        ease: "easeOut",
                      }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] font-mono mb-2 text-[#888]">
                    <span>Node_Eval_Rate</span>
                    <span className="text-[#F27D26] font-bold tracking-widest">
                      1.2M/s
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-[#1A1A1A] rounded-full overflow-hidden shadow-inner">
                    <motion.div
                      className="h-full bg-gradient-to-r from-[#F27D26] to-[#FFBD2E]"
                      initial={{ width: "0%" }}
                      whileInView={{ width: "92%" }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 1.5,
                        delay: 0.7,
                        ease: "easeOut",
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </aside>
  );
}
