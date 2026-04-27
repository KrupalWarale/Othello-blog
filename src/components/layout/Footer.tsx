export function Footer() {
  return (
    <footer className="h-10 border-t border-[#222] px-8 flex items-center justify-between text-[10px] font-mono text-[#555] shrink-0 sticky bottom-0 z-50 bg-[#0A0A0B]">
      <div className="flex gap-6">
        <span>STATUS: <span className="text-[#27C93F] font-bold">STABLE</span></span>
        <span className="hidden sm:inline">LATENCY: 14ms</span>
        <span className="hidden md:inline">VOICE_ACCURACY: 98.4%</span>
      </div>
      <div className="hidden sm:block">
        © 2026 AUTONOMOUS_GAMES_LAB // OTHELLO_AI_ENGINE.v2.0
      </div>
    </footer>
  );
}
