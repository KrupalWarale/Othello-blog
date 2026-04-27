import { cn } from "../lib/utils";
import { motion } from "motion/react";
import type { ReactNode, FC } from "react";

interface AlgorithmSectionProps {
  title: string;
  id: string;
  icon: any;
  simpleExplanation: string;
  technicalDetails: string;
  pseudocode: string;
  complexity: {
    time: string;
    space: string;
  };
  pros: string[];
  cons: string[];
  visual: ReactNode;
}

export const AlgorithmSection: FC<AlgorithmSectionProps> = ({
  title,
  id,
  simpleExplanation,
  technicalDetails,
  pseudocode,
  complexity,
  pros,
  cons,
  visual,
}) => {
  const isOrange = id === "alphabeta" || id === "greedy";
  const accentBorder = isOrange ? "border-[#F27D26]" : "border-[#22D3EE]";
  const accentText = isOrange ? "text-[#F27D26]" : "text-[#22D3EE]";

  return (
    <motion.section
      id={id}
      className="py-24 border-b border-[#222] scroll-mt-20 overflow-hidden"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#222] pb-6 mb-16 gap-6">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-5xl font-display font-extrabold tracking-tighter text-white uppercase italic"
        >
          {title}
        </motion.h2>
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-xs font-mono text-[#555] tracking-[0.3em] uppercase"
        >
          Protocol_Index: {id.toUpperCase()}_v.01
        </motion.span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div className="space-y-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className={cn(
              "p-10 bg-[#151517] border-l-4 rounded-r-3xl shadow-2xl hover:shadow-[0_0_30px_rgba(255,255,255,0.05)] transition-shadow",
              accentBorder,
            )}
          >
            <h3 className="text-xs font-mono uppercase tracking-widest text-[#555] mb-4">
              // INTUITION.LOG
            </h3>
            <p className="text-2xl text-white leading-snug font-bold italic tracking-tight">
              "{simpleExplanation}"
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <h3 className="text-xs font-mono uppercase tracking-widest text-[#555] mb-4">
              // TECHNICAL_DEEP_DIVE
            </h3>
            <p className="text-[#888] leading-relaxed text-lg">
              {technicalDetails}
            </p>
          </motion.div>

          <div className="grid grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="bg-[#111] p-6 rounded-2xl border border-[#222] hover:bg-[#151515] transition-colors group"
            >
              <h4 className="text-xs font-mono uppercase text-[#666] mb-4 tracking-widest font-bold group-hover:text-[#22D3EE] transition-colors">
                Efficiency_Plus
              </h4>
              <ul className="text-sm space-y-3 text-[#E0E0E0]">
                {pros.map((pro, i) => (
                  <motion.li
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + i * 0.1 }}
                    key={i}
                    className="flex gap-3 items-start"
                  >
                    <span className={cn("font-bold mt-0.5", accentText)}>
                      ++
                    </span>
                    <span className="leading-tight">{pro}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="bg-[#111] p-6 rounded-2xl border border-[#222] hover:bg-[#151515] transition-colors group"
            >
              <h4 className="text-xs font-mono uppercase text-[#666] mb-4 tracking-widest font-bold group-hover:text-[#F27D26] transition-colors">
                Logic_Constraints
              </h4>
              <ul className="text-sm space-y-3 text-[#E0E0E0]">
                {cons.map((con, i) => (
                  <motion.li
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    key={i}
                    className="flex gap-3 items-start"
                  >
                    <span className="text-[#F27D26] font-bold mt-0.5">--</span>
                    <span className="leading-tight">{con}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>

        <div className="space-y-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotateX: 10 }}
            whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
            viewport={{ once: true }}
            transition={{
              delay: 0.2,
              type: "spring",
              bounce: 0.4,
              duration: 0.8,
            }}
            className="bg-black rounded-3xl border border-[#222] p-12 min-h-[400px] flex flex-col justify-center items-center relative overflow-hidden group style={{ perspective: 1000 }}"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.03)_0%,_transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
            <div className="absolute top-4 right-4 text-xs font-mono uppercase text-[#333] group-hover:text-[#555] transition-colors z-10">
              VISUAL_SIM_LAYER_0
            </div>
            <div className="relative z-10">{visual}</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="bg-[#1A1A1A] rounded-2xl p-8 border border-[#333] hover:shadow-[0_0_20px_rgba(0,0,0,0.5)] transition-shadow"
          >
            <h4 className="text-xs font-mono uppercase text-[#555] mb-6 tracking-widest">
              Runtime_Complexity
            </h4>
            <table className="w-full text-base font-mono text-[#888]">
              <tbody>
                <tr className="border-b border-[#333]">
                  <td className="py-4 text-[#666]">Time</td>
                  <td className="py-4 text-white text-right font-bold tracking-wider">
                    {complexity.time}
                  </td>
                </tr>
                <tr>
                  <td className="py-4 text-[#666]">Space</td>
                  <td className="py-4 text-white text-right font-bold tracking-wider">
                    {complexity.space}
                  </td>
                </tr>
              </tbody>
            </table>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="bg-[#050505] rounded-2xl border border-[#333] p-8 font-mono text-xs leading-relaxed shadow-xl group hover:border-[#444] transition-colors relative"
          >
            <div className="absolute inset-0 bg-[#22D3EE]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"></div>
            <div className="flex gap-2 mb-6 shadow-sm relative z-10">
              <div className="w-3 h-3 rounded-full bg-[#FF5F56] shadow-[0_0_10px_#FF5F5680]"></div>
              <div className="w-3 h-3 rounded-full bg-[#FFBD2E] shadow-[0_0_10px_#FFBD2E80]"></div>
              <div className="w-3 h-3 rounded-full bg-[#27C93F] shadow-[0_0_10px_#27C93F80]"></div>
            </div>
            <pre className="text-[#61AFEF] overflow-x-auto custom-scrollbar pb-2 relative z-10">
              <code>{pseudocode}</code>
            </pre>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};
