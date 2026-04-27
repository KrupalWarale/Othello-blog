import { NavLink } from 'react-router-dom';

export function Header() {
  return (
    <nav className="h-20 border-b border-[#222] px-10 flex items-center justify-between bg-[#0A0A0B]/80 backdrop-blur-md shrink-0 sticky top-0 z-50">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 bg-[#22D3EE] rounded-xl flex items-center justify-center font-bold text-black font-display text-xl transition-transform hover:scale-105">O</div>
        <span className="font-mono text-base tracking-[0.2em] font-bold text-white">SYSTEM.LOG</span>
      </div>
      <div className="flex gap-10 text-xs uppercase tracking-[0.2em] font-bold">
        <NavLink 
          to="/" 
          className={({ isActive }) => 
            `relative py-2 transition-colors ${isActive ? "text-[#22D3EE]" : "text-[#888] hover:text-[#E0E0E0]"}`
          }
        >
          {({ isActive }) => (
            <>
              Exploration
              {isActive && (
                <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-[#22D3EE] rounded-full shadow-[0_0_10px_#22D3EE]" />
              )}
            </>
          )}
        </NavLink>
        <NavLink 
          to="/algorithms" 
          className={({ isActive }) => 
            `relative py-2 transition-colors ${isActive ? "text-[#22D3EE]" : "text-[#888] hover:text-[#E0E0E0]"}`
          }
        >
          {({ isActive }) => (
            <>
              Algorithms
              {isActive && (
                <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-[#22D3EE] rounded-full shadow-[0_0_10px_#22D3EE]" />
              )}
            </>
          )}
        </NavLink>
        <NavLink 
          to="/analysis" 
          className={({ isActive }) => 
            `relative py-2 transition-colors ${isActive ? "text-[#22D3EE]" : "text-[#888] hover:text-[#E0E0E0]"}`
          }
        >
          {({ isActive }) => (
             <>
               Analysis
               {isActive && (
                 <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-[#22D3EE] rounded-full shadow-[0_0_10px_#22D3EE]" />
               )}
             </>
          )}
        </NavLink>
        <NavLink 
          to="/voice-api" 
          className={({ isActive }) => 
            `relative py-2 transition-colors ${isActive ? "text-[#22D3EE]" : "text-[#888] hover:text-[#E0E0E0]"}`
          }
        >
          {({ isActive }) => (
              <>
                Voice_API
                {isActive && (
                  <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-[#22D3EE] rounded-full shadow-[0_0_10px_#22D3EE]" />
                )}
              </>
          )}
        </NavLink>
      </div>
    </nav>
  );
}
