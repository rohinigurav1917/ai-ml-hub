import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function GlobalSearch({ isOpen, onClose, onOpen }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState({ tools: [], courses: [], projects: [] });
  const navigate = useNavigate();

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else if (onOpen) onOpen();
      }
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose, onOpen]);

  useEffect(() => {
    if (!query.trim()) {
      setResults({ tools: [], courses: [], projects: [] });
      return;
    }
    const timer = setTimeout(() => {
      axios
        .get(`${import.meta.env.VITE_API_URL}/search?q=${encodeURIComponent(query)}`)
        .then((res) => setResults(res.data))
        .catch(() => {});
    }, 250);
    return () => clearTimeout(timer);
  }, [query]);

  if (!isOpen) return null;

  const go = (path) => {
    navigate(path);
    setQuery('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 flex items-start justify-center pt-20 p-4" onClick={onClose}>
      <div
        className="w-full max-w-xl bg-[#1a1c24] border border-slate-700 rounded-xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center px-4 border-b border-slate-700">
          <span className="text-slate-400 mr-2">🔍</span>
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search 30 courses, 30 Python projects, or AI/ML tools..."
            className="w-full py-3.5 bg-transparent text-sm text-white focus:outline-none"
          />
          <button onClick={onClose} className="text-xs text-slate-400 hover:text-white cursor-pointer">
            ESC
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-4 space-y-4 text-sm">
          {results.tools.length > 0 && (
            <div>
              <p className="text-xs font-bold uppercase text-[#66FCF1] mb-1.5">Tools</p>
              {results.tools.map((t) => (
                <button
                  key={t._id}
                  onClick={() => go(`/${t.category.toLowerCase()}/tools`)}
                  className="w-full text-left px-3 py-2 rounded hover:bg-[#1F2833] flex justify-between cursor-pointer"
                >
                  <span className="text-white font-medium">{t.name}</span>
                  <span className="text-xs text-slate-400">{t.category}</span>
                </button>
              ))}
            </div>
          )}

          {results.courses.length > 0 && (
            <div>
              <p className="text-xs font-bold uppercase text-[#00e676] mb-1.5">Courses</p>
              {results.courses.map((c) => (
                <button
                  key={c._id}
                  onClick={() => go(`/${c.category.toLowerCase()}/courses`)}
                  className="w-full text-left px-3 py-2 rounded hover:bg-[#1F2833] flex justify-between cursor-pointer"
                >
                  <span className="text-white font-medium">{c.title}</span>
                  <span className="text-xs text-slate-400">{c.category}</span>
                </button>
              ))}
            </div>
          )}

          {results.projects.length > 0 && (
            <div>
              <p className="text-xs font-bold uppercase text-amber-400 mb-1.5">Projects</p>
              {results.projects.map((p) => (
                <button
                  key={p._id}
                  onClick={() => go(`/${p.category.toLowerCase()}/projects`)}
                  className="w-full text-left px-3 py-2 rounded hover:bg-[#1F2833] flex justify-between cursor-pointer"
                >
                  <span className="text-white font-medium">{p.title}</span>
                  <span className="text-xs text-slate-400">{p.category} • {p.difficulty}</span>
                </button>
              ))}
            </div>
          )}

          {query && results.tools.length === 0 && results.courses.length === 0 && results.projects.length === 0 && (
            <p className="text-center text-slate-400 py-4">No matches found for "{query}".</p>
          )}
        </div>
      </div>
    </div>
  );
}