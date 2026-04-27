import { motion } from "motion/react";
import { AlgorithmSection } from "../components/AlgorithmSection";

const algos = [
  {
    id: "greedy",
    title: "Greedy Search",
    icon: null,
    simpleExplanation:
      "Take whatever looks best right now and hope for the best. It's the impulsive toddler of algorithms.",
    technicalDetails:
      "The Greedy algorithm evaluates only the immediate next state. In Othello, it typically counts the difference in pieces (parity) or weighted square values. It lacks foresight, making it extremely fast but susceptible to traps where an opponent sacrifices pieces to gain a strategic corner later.",
    pros: [
      "Negligible overhead",
      "Good for mobile/embedded",
      "No tree search required",
    ],
    cons: ["Easily trapped", "Zero foresight", "Fails at mid-game complexity"],
    complexity: { time: "O(moves)", space: "O(1)" },
    pseudocode: `function greedy(board):
  best_move = null
  max_score = -infinity
  
  for move in board.legal_moves():
    score = evaluate(board.apply(move))
    if score > max_score:
      max_score = score
      best_move = move
  
  return best_move`,
    visual: (
      <div className="flex flex-col items-center gap-6">
        <div className="flex gap-6 font-mono text-3xl">
          <div className="w-20 h-20 flex items-center justify-center rounded-2xl border-2 border-[#333] text-[#555] shadow-inner bg-[#111]">
            12
          </div>
          <div className="w-20 h-20 flex items-center justify-center rounded-2xl border-2 border-[#F27D26] bg-[#F27D26]/10 text-[#F27D26] font-bold shadow-[0_0_30px_rgba(242,125,38,0.2)]">
            45
          </div>
          <div className="w-20 h-20 flex items-center justify-center rounded-2xl border-2 border-[#333] text-[#555] shadow-inner bg-[#111]">
            08
          </div>
        </div>
        <div className="text-xs uppercase tracking-widest text-[#F27D26] font-bold">
          Max value selected
        </div>
      </div>
    ),
  },
  {
    id: "minimax",
    title: "Minimax Engine",
    icon: null,
    simpleExplanation:
      "I think you'll do what's best for you, so I'll do what's best for me assuming you're smart.",
    technicalDetails:
      "Minimax explores the entire game tree up to a specific depth. It assumes both players play optimally. One player tries to maximize the score, while the other tries to minimize it. The core recursive step works backwards from the leaves to the root.",
    pros: [
      "Guaranteed optimal (at depth)",
      "Classic zero-sum strategy",
      "Full foresight",
    ],
    cons: [
      "Exponential growth",
      "Slow at high depths",
      "Redundant path analysis",
    ],
    complexity: { time: "O(b^d)", space: "O(d)" },
    pseudocode: `function minimax(node, depth, max_player):
  if depth == 0 or node.is_terminal():
    return evaluate(node)

  if max_player:
    value = -infinity
    for child in node.children():
      value = max(value, minimax(child, depth-1, false))
    return value
  else:
    value = +infinity
    for child in node.children():
      value = min(value, minimax(child, depth-1, true))
    return value`,
    visual: (
      <svg
        viewBox="0 0 200 120"
        className="w-full h-auto max-w-sm mx-auto drop-shadow-2xl"
      >
        <circle
          cx="100"
          cy="20"
          r="16"
          className="fill-[#1A1A1A] stroke-[#22D3EE] stroke-2"
        />
        <line
          x1="100"
          y1="36"
          x2="60"
          y2="76"
          className="stroke-[#555] stroke-2"
        />
        <line
          x1="100"
          y1="36"
          x2="140"
          y2="76"
          className="stroke-[#555] stroke-2"
        />
        <rect
          x="46"
          y="76"
          width="28"
          height="28"
          rx="6"
          className="fill-[#1A1A1A] stroke-[#F27D26] stroke-2"
        />
        <rect
          x="126"
          y="76"
          width="28"
          height="28"
          rx="6"
          className="fill-[#1A1A1A] stroke-[#F27D26] stroke-2"
        />
        <text
          x="60"
          y="120"
          className="text-[12px] fill-[#888] text-center font-mono uppercase font-bold"
          textAnchor="middle"
        >
          Min_L1
        </text>
        <text
          x="140"
          y="120"
          className="text-[12px] fill-[#888] text-center font-mono uppercase font-bold"
          textAnchor="middle"
        >
          Min_L1
        </text>
      </svg>
    ),
  },
  {
    id: "alphabeta",
    title: "Alpha-Beta Pruner",
    icon: null,
    simpleExplanation:
      "Why keep searching a path I already know I won't take because you've got a better move elsewhere?",
    technicalDetails:
      "An optimization of Minimax that 'prunes' branches that cannot possibly influence the final decision. Alpha represents the best score the maximizing player can guarantee, while Beta is the best score the minimizing player can guarantee.",
    pros: [
      "Significant performance boost",
      "Higher search depth",
      "Same result as Minimax",
    ],
    cons: [
      "Heuristics-dependent",
      "Move ordering critical",
      "Implementation complexity",
    ],
    complexity: { time: "O(b^(d/2)) optimal", space: "O(d)" },
    pseudocode: `function alphabeta(node, depth, α, β, max_p):
  if depth == 0 or node.is_terminal(): return eval(node)

  if max_p:
    v = -infinity
    for child in node.children():
      v = max(v, alphabeta(child, depth-1, α, β, false))
      α = max(α, v)
      if β <= α: break // Prune condition
    return v
  else:
    // minimizer logic
    ...`,
    visual: (
      <div className="relative p-12 border-4 border-dashed border-[#F27D26]/30 bg-[#F27D26]/5 rounded-[3rem] flex flex-col items-center justify-center aspect-square shadow-inner">
        <span className="absolute top-8 text-[#F27D26] font-mono text-xs tracking-widest uppercase mb-4 font-bold">
          Branch_Pruned
        </span>
        <span className="text-5xl line-through text-[#666] font-bold opacity-50">
          NODE_X
        </span>
      </div>
    ),
  },
  {
    id: "mcts",
    title: "Monte Carlo TS",
    icon: null,
    simpleExplanation:
      "I'll simulate thousands of finish-games from here at random. The path with the most wins overall is likely the winner.",
    technicalDetails:
      "MCTS doesn't rely on handcrafted heuristics. It uses 4 phases: Selection (following best UCB1 value), Expansion, Simulation, and Backpropagation.",
    pros: [
      "No heuristic required",
      "Handles non-linear states",
      "Interruptible (anytime search)",
    ],
    cons: [
      "Computationally heavy",
      "Needs high simulations",
      "High variance in early stages",
    ],
    complexity: { time: "O(Sims * Playout)", space: "O(Nodes)" },
    pseudocode: `function MCTS(root):
  while resources_available():
    leaf = select(root)
    child = expand(leaf)
    result = simulate(child)
    backpropagate(child, result)
  
  return root.most_visited_child()`,
    visual: (
      <div className="p-8 bg-[#151517] w-full max-w-[280px] rounded-3xl text-center font-mono border border-[#333] shadow-2xl relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#22D3EE]/0 via-[#22D3EE] to-[#22D3EE]/0 opacity-50"></div>
        <div className="text-xs text-[#22D3EE] uppercase tracking-[0.2em] mb-6 font-bold">
          MCTS_ROLLOUTS
        </div>
        <div className="text-6xl font-bold text-white tracking-tighter tabular-nums drop-shadow-lg">
          1.2M
        </div>
        <div className="text-[11px] text-[#888] uppercase mt-4 tracking-widest">
          Simulations / Sec
        </div>
      </div>
    ),
  },
];

export function Algorithms() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4 }}
      className="p-10 lg:p-16 max-w-7xl mx-auto pb-32 space-y-10 hidden-scrollbar"
    >
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
        className="mb-16 border-l-4 border-[#22D3EE] pl-8 py-6 bg-gradient-to-r from-[#22D3EE]/10 via-[#1A1A1A] to-transparent rounded-r-2xl shadow-xl relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-[#22D3EE]/5 animate-pulse" />
        <div className="relative z-10">
          <h2 className="text-4xl font-display font-extrabold text-white tracking-tighter uppercase italic">
            Search Core Systems
          </h2>
          <p className="text-sm text-[#22D3EE] font-mono mt-3 uppercase tracking-[0.2em] font-bold">
            Comparing 4 distinct operational search layers
          </p>
        </div>
      </motion.div>

      {algos.map((algo) => (
        <AlgorithmSection key={algo.id} {...algo} />
      ))}
    </motion.div>
  );
}
