import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar({ user, xp = 20, onOpenAuth, onLogout, onOpenSearch }) {
  const { pathname } = useLocation();
  const isAi = pathname.startsWith('/ai');
  const isMl = pathname.startsWith('/ml');
  const [scrollPct, setScrollPct] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollPct(0);
        return;
      }
      setScrollPct(Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-[#1a1c24]/95 backdrop-blur-md border-b border-slate-800 shadow-md">
      {/* Primary Top Row */}
      <div className="h-14 px-3 sm:px-5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-4 min-w-0">
          <Link
            to="/ai"
            className="text-base sm:text-lg font-extrabold tracking-tight text-white flex items-center gap-1.5 shrink-0 group"
          >
            <span className="px-2 py-0.5 rounded bg-[#00e676] text-slate-950 font-black text-xs sm:text-sm group-hover:scale-105 transition-transform">
              AI/ML
            </span>
            <span>Hub</span>
          </Link>

          {/* Desktop Navigation Tabs */}
          <nav className="hidden md:flex items-center gap-2">
            <Link
              to="/ai"
              className={`px-3 py-1.5 rounded-md text-sm font-semibold transition-all duration-200 ${
                isAi ? 'bg-[#00e676] text-slate-950 shadow-sm' : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              AI Track
            </Link>
            <Link
              to="/ml"
              className={`px-3 py-1.5 rounded-md text-sm font-semibold transition-all duration-200 ${
                isMl ? 'bg-[#66FCF1] text-slate-950 shadow-sm' : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              ML Track
            </Link>
            <Link
              to="/leaderboard"
              className={`px-3 py-1.5 rounded-md text-sm font-semibold transition-all duration-200 ${
                pathname === '/leaderboard'
                  ? 'bg-amber-400 text-slate-950'
                  : 'text-amber-300 hover:bg-slate-800'
              }`}
            >
              🏆 Leaderboard
            </Link>
          </nav>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search"
            className="p-2 sm:px-3 sm:py-1.5 rounded-lg text-xs bg-[#1F2833] text-slate-300 border border-slate-700 hover:border-[#00e676] active:scale-95 transition cursor-pointer flex items-center gap-1.5"
          >
            <span>🔍</span>
            <span className="hidden sm:inline">Search</span>
          </button>

          {user?.role === 'admin' && (
            <Link
              to="/admin"
              className="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-400 text-slate-950 hover:opacity-90 shrink-0"
            >
              Admin
            </Link>
          )}

          {user ? (
            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                className="px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#1F2833] text-[#66FCF1] border border-slate-700 hover:border-[#66FCF1] active:scale-95 transition flex items-center gap-1.5 cursor-pointer"
              >
                <span className="max-w-16 sm:max-w-none truncate">
                  {(user.name || 'User').split(' ')[0]}
                </span>
                <span className="hidden sm:inline text-[11px] font-bold text-[#00e676]">
                  • {xp} XP
                </span>
                <span className="text-[10px] text-slate-400">{menuOpen ? '▲' : '▼'}</span>
              </button>

              {menuOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-xl bg-[#1a1c24] border border-slate-700 shadow-2xl py-1.5 z-50 animate-fade-up">
                  <div className="px-3.5 py-2 border-b border-slate-800">
                    <p className="text-xs font-bold text-white truncate">{user.name}</p>
                    <p className="text-[11px] font-bold text-[#00e676] mt-0.5">⚡ {xp} XP Earned</p>
                  </div>

                  <Link
                    to="/profile"
                    onClick={() => setMenuOpen(false)}
                    className="block px-3.5 py-2 text-xs text-slate-200 hover:bg-[#1F2833] hover:text-[#66FCF1] transition"
                  >
                    👤 My Profile & Certificates
                  </Link>

                  <Link
                    to="/leaderboard"
                    onClick={() => setMenuOpen(false)}
                    className="block px-3.5 py-2 text-xs text-slate-200 hover:bg-[#1F2833] hover:text-amber-300 transition"
                  >
                    🏆 XP Leaderboard
                  </Link>

                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onLogout();
                    }}
                    className="w-full text-left px-3.5 py-2 text-xs font-semibold text-red-400 hover:bg-red-950/40 border-t border-slate-800 mt-1 transition cursor-pointer"
                  >
                    🚪 Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold bg-[#00e676] text-slate-950 hover:opacity-90 active:scale-95 transition cursor-pointer shrink-0"
            >
              Login
            </button>
          )}
        </div>
      </div>

      {/* Mobile Track Switcher Sub-Bar */}
      <nav className="md:hidden grid grid-cols-3 gap-1.5 px-3 py-2 bg-[#14161e] border-t border-slate-800/80">
        <Link
          to="/ai"
          className={`text-center py-1.5 rounded-md text-xs font-bold transition ${
            isAi ? 'bg-[#00e676] text-slate-950' : 'bg-[#1F2833] text-slate-300'
          }`}
        >
          AI Track
        </Link>
        <Link
          to="/ml"
          className={`text-center py-1.5 rounded-md text-xs font-bold transition ${
            isMl ? 'bg-[#66FCF1] text-slate-950' : 'bg-[#1F2833] text-slate-300'
          }`}
        >
          ML Track
        </Link>
        <Link
          to="/leaderboard"
          className={`text-center py-1.5 rounded-md text-xs font-bold transition ${
            pathname === '/leaderboard'
              ? 'bg-amber-400 text-slate-950'
              : 'bg-[#1F2833] text-amber-300'
          }`}
        >
          🏆 Ranks
        </Link>
      </nav>

      {/* Live Lesson Reading Progress Bar */}
      <div className="h-0.5 w-full bg-slate-900">
        <div
          className="h-full bg-linear-to-r from-[#00e676] to-[#66FCF1] transition-all duration-150"
          style={{ width: `${scrollPct}%` }}
        />
      </div>
    </header>
  );
}