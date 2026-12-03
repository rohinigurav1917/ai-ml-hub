import { useEffect, useState } from 'react';
import axios from 'axios';
import Sidebar from '../../components/Sidebar';
import CodeBlock from '../../components/CodeBlock';

export default function MlProjects({ user, bookmarkedIds, onToggleProject, onOpenAuth }) {
  const [projects, setProjects] = useState([]);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}/ml/projects`).then((res) => setProjects(res.data));
  }, []);

  const visible = filter === 'All' ? projects : projects.filter((p) => p.difficulty === filter);

  return (
    <div className="flex flex-col md:flex-row min-h-[calc(100vh-3.5rem)]">
      <Sidebar track="ML" />
      <main className="flex-1 w-full p-4 sm:p-8 max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <h1 className="text-xl sm:text-3xl font-extrabold text-white">ML Projects & Live Python ({projects.length})</h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-0.5">Run Scikit-Learn & NumPy pipelines directly in your browser.</p>
          </div>
          <div className="flex overflow-x-auto no-scrollbar gap-1.5 pb-1">
            {['All', 'Beginner', 'Intermediate', 'Advanced'].map((lvl) => (
              <button
                key={lvl}
                onClick={() => setFilter(lvl)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 cursor-pointer ${
                  filter === lvl ? 'bg-[#66FCF1] text-slate-950' : 'bg-[#1a1c24] text-slate-300 border border-slate-700'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-5">
          {visible.map((proj) => {
            const saved = bookmarkedIds.includes(proj._id);
            return (
              <div key={proj._id} className="bg-[#1a1c24] border border-slate-800 rounded-xl p-4 sm:p-5 shadow">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-[#1F2833] text-[#66FCF1]">
                        {proj.difficulty}
                      </span>
                      {proj.techStack.map((tech, i) => (
                        <span key={i} className="text-[11px] text-slate-400 bg-slate-800 px-2 py-0.5 rounded">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <h2 className="text-base sm:text-lg font-bold text-white">{proj.title}</h2>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">{proj.description}</p>
                  </div>

                  <button
                    onClick={() => (user ? onToggleProject(proj._id) : onOpenAuth())}
                    className={`w-full sm:w-auto px-3.5 py-2 sm:py-1.5 rounded-lg text-xs font-bold border shrink-0 cursor-pointer transition text-center ${
                      saved
                        ? 'bg-[#66FCF1] text-slate-950 border-[#66FCF1]'
                        : 'bg-[#1F2833] text-slate-200 border-slate-700 hover:border-[#66FCF1]'
                    }`}
                  >
                    {saved ? '★ Saved (+20 XP)' : '☆ Save Project'}
                  </button>
                </div>

                <CodeBlock title={proj.title} language={proj.language} code={proj.sourceCode} />
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}