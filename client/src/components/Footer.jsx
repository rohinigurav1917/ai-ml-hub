import { Link, useLocation } from 'react-router-dom';

export default function Footer() {
  const { pathname } = useLocation();
  const isMl = pathname.startsWith('/ml');
  const hasSidebar = pathname.startsWith('/ai') || isMl;
  const base = isMl ? '/ml' : '/ai';
  const trackLabel = isMl ? 'ML' : 'AI';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className={`bg-[#1a1c24] border-t border-slate-800 mt-12 pt-8 pb-20 sm:pb-8 px-4 sm:px-6 text-xs text-slate-400 ${
        hasSidebar ? 'md:ml-64' : ''
      }`}
    >
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Top Row: Brand + Back to Top Button */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-white font-extrabold text-sm">AI/ML Hub</span>
            <p className="mt-1">
              Interactive Artificial Intelligence & Machine Learning Learning Platform.
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="w-full sm:w-auto px-4 py-2.5 rounded-lg bg-[#1F2833] text-[#00e676] border border-slate-700 hover:border-[#00e676] font-bold text-xs flex items-center justify-center gap-1.5 active:scale-95 transition cursor-pointer"
          >
            <span>↑</span>
            <span>Back to Top</span>
          </button>
        </div>

        {/* Quick Topic & Track Navigation Links */}
        <div className="pt-4 border-t border-slate-800/80 grid grid-cols-2 sm:flex sm:flex-wrap gap-3 sm:gap-5 text-slate-300 font-medium">
          <Link to={base} className="hover:text-[#00e676] transition">
            {trackLabel} Overview
          </Link>
          <Link to={`${base}/tools`} className="hover:text-[#00e676] transition">
            {trackLabel} Tools
          </Link>
          <Link to={`${base}/courses`} className="hover:text-[#00e676] transition">
            {trackLabel} Courses (15)
          </Link>
          <Link to={`${base}/projects`} className="hover:text-[#00e676] transition">
            {trackLabel} Projects (15)
          </Link>
          <Link to={`${base}/interview`} className="hover:text-[#00e676] transition">
            Flashcards
          </Link>
          <Link to={`${base}/quiz`} className="hover:text-[#00e676] transition">
            Quiz & Certificate
          </Link>
          <Link to="/leaderboard" className="text-amber-300 hover:text-amber-200 transition">
            🏆 Leaderboard
          </Link>
        </div>

        <p className="text-slate-500 pt-2">
          Built with MERN Stack & Pyodide • © 2026 Rohini Gurav
        </p>
      </div>
    </footer>
  );
}