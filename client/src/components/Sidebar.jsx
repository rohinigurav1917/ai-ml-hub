import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Sidebar({ track = 'AI' }) {
  const [open, setOpen] = useState(false);
  const [showMobileBar, setShowMobileBar] = useState(true);
  const lastScrollY = useRef(0);
  const { pathname, hash } = useLocation();
  const base = track === 'AI' ? '/ai' : '/ml';

  const menuItems = [
    { label: '1. Introduction', to: `${base}#intro` },
    { label: '2. Benefits', to: `${base}#benefits` },
    { label: '3. Evolution', to: `${base}#evolution` },
    { label: '4. Advantages & Disadvantages', to: `${base}#pros-cons` },
    { label: '5. Recent Improvements', to: `${base}#recent` },
    { label: '6. Future Scope', to: `${base}#future` },
    { label: '7. Top 10 Tools (Images)', to: `${base}/tools#top10` },
    { label: '8. All Available Tools', to: `${base}/tools#all` },
    { label: '9. Courses (15 Videos + Q&A)', to: `${base}/courses` },
    { label: '10. Projects + Live Python (15)', to: `${base}/projects` },
    { label: '11. Interview Flashcards', to: `${base}/interview` },
    { label: '12. Quiz & Certificate', to: `${base}/quiz` },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY <= 40 || currentY < lastScrollY.current) {
        setShowMobileBar(true);
      } else if (currentY > lastScrollY.current && !open) {
        setShowMobileBar(false);
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [open]);

  const isActive = (itemTo) => {
    const [itemPath, itemHash] = itemTo.split('#');
    if (itemHash) return pathname === itemPath && hash === `#${itemHash}`;
    return pathname === itemPath;
  };

  return (
    <>
      {/* Dynamic Mobile Section Bar: Hides on scroll down, reappears on scroll up or at top */}
      <div
        className={`md:hidden fixed top-23.25 left-0 right-0 z-30 bg-[#1F2833]/95 backdrop-blur-md border-b border-slate-700 shadow transition-transform duration-300 ease-out ${
          showMobileBar || open ? 'translate-y-0' : '-translate-y-full pointer-events-none'
        }`}
      >
        <div className="flex items-center justify-between px-3.5 py-2.5">
          <span className="text-xs font-bold uppercase tracking-wider text-[#66FCF1]">
            {track} Sections ({menuItems.length})
          </span>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="px-3.5 py-1.5 text-xs font-bold rounded-md bg-[#12141b] text-white border border-slate-600 active:scale-95 transition cursor-pointer"
          >
            {open ? 'Close ✕' : 'Topics ☰'}
          </button>
        </div>

        {/* Mobile Dropdown Panel */}
        {open && (
          <div className="bg-[#1a1c24] border-t border-slate-700 shadow-2xl p-3 max-h-[65vh] overflow-y-auto animate-fade-up">
            <nav className="grid grid-cols-1 gap-1">
              {menuItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={`block px-3 py-2.5 rounded-lg text-xs transition ${
                    isActive(item.to)
                      ? 'bg-[#00e676] text-slate-950 font-bold'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </div>

      {/* Mobile Spacer to offset bar height at top of page */}
      <div className="md:hidden h-11 shrink-0" aria-hidden="true" />

      {/* Desktop Layout Spacer */}
      <div className="hidden md:block md:w-64 shrink-0" aria-hidden="true" />

      {/* Desktop Fixed Full-Viewport Sidebar */}
      <aside className="hidden md:flex md:flex-col md:justify-between md:fixed md:top-14 md:bottom-0 md:left-0 md:w-64 z-20 bg-[#1a1c24] border-r border-slate-800">
        <div className="p-4 overflow-y-auto flex-1">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 px-2">
            {track} Learning Path
          </p>
          <nav className="space-y-1">
            {menuItems.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className={`block px-3 py-2 rounded-lg text-sm transition ${
                  isActive(item.to)
                    ? 'bg-[#00e676] text-slate-950 font-bold'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="p-4 border-t border-slate-800 bg-[#14161e] shrink-0">
          <p className="text-[11px] text-slate-400 mb-2">Ready to test your knowledge?</p>
          <Link
            to={`${base}/quiz`}
            className="block w-full text-center py-2 rounded-lg bg-[#1F2833] text-[#66FCF1] border border-slate-700 hover:border-[#66FCF1] text-xs font-bold transition"
          >
            Take {track} Certification Quiz →
          </Link>
        </div>
      </aside>
    </>
  );
}