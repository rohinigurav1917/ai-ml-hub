import { useEffect, useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import axios from 'axios';
import Sidebar from '../../components/Sidebar';
import ExerciseBox from '../../components/ExerciseBox';

export default function AiOverview({ user, token, completedExercises, onExerciseComplete, onOpenAuth }) {
  const [data, setData] = useState(null);
  const { hash } = useLocation();

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}/ai/overview`).then((res) => setData(res.data));
  }, []);

  useEffect(() => {
    if (hash && data) {
      const el = document.getElementById(hash.replace('#', ''));
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  }, [hash, data]);

  return (
    <div className="flex flex-col md:flex-row min-h-[calc(100vh-3.5rem)]">
      <Sidebar track="AI" />
      <main className="flex-1 w-full p-4 sm:p-8 max-w-5xl mx-auto space-y-6 sm:space-y-8">
        {!data ? (
          <p className="text-sm text-slate-400">Loading AI Documentation...</p>
        ) : (
          <>
            <section id="intro" className="scroll-mt-36 md:scroll-mt-20 bg-[#1a1c24] p-4 sm:p-6 rounded-xl border border-slate-800 shadow">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#00e676]">AI Tutorial • Module 1</span>
                <Link to="/ai/tools" className="px-3 py-1.5 text-xs font-bold rounded-md bg-[#00e676] text-slate-950">
                  Next: Tools →
                </Link>
              </div>
              <h1 className="text-xl sm:text-3xl font-extrabold text-white mb-3">Introduction to Artificial Intelligence</h1>
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base">{data.introduction}</p>
            </section>

            <ExerciseBox
              exerciseId="ai-ex-1"
              title="Cosine Similarity Check"
              prompt="Complete the NumPy dot product expression to compute similarity between two embedding vectors a and b:"
              codeBefore={`import numpy as np\na = np.array([1, 2])\nb = np.array([3, 4])\nsim = np.`}
              codeAfter={`(a, b)\nprint(sim)`}
              expectedAnswer="dot"
              hint="Use NumPy's 3-letter vector multiplication function: dot"
              user={user}
              token={token}
              completedExercises={completedExercises}
              onComplete={onExerciseComplete}
              onOpenAuth={onOpenAuth}
            />

            <section id="benefits" className="scroll-mt-36 md:scroll-mt-20 bg-[#1a1c24] p-4 sm:p-6 rounded-xl border border-slate-800">
              <h2 className="text-lg sm:text-xl font-bold text-[#66FCF1] mb-4">Benefits of AI</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {data.benefits.map((item, i) => (
                  <div key={i} className="p-3.5 sm:p-4 rounded-lg bg-[#1F2833] border border-slate-700 text-xs sm:text-sm text-slate-200 leading-relaxed">
                    <span className="text-[#00e676] font-bold mr-2">✓</span>
                    {item}
                  </div>
                ))}
              </div>
            </section>

            <section id="evolution" className="scroll-mt-36 md:scroll-mt-20 bg-[#1a1c24] p-4 sm:p-6 rounded-xl border border-slate-800">
              <h2 className="text-lg sm:text-xl font-bold text-[#66FCF1] mb-4">Evolution of Artificial Intelligence</h2>
              <div className="space-y-4 border-l-2 border-[#00e676] pl-4 sm:pl-5 ml-1">
                {data.evolution.map((step, i) => (
                  <div key={i}>
                    <span className="text-[11px] font-mono uppercase px-2 py-0.5 rounded bg-[#1F2833] text-[#00e676]">
                      {step.era}
                    </span>
                    <h3 className="text-sm sm:text-base font-bold text-white mt-1.5">{step.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-400 mt-0.5 leading-relaxed">{step.description}</p>
                  </div>
                ))}
              </div>
            </section>

            <section id="pros-cons" className="scroll-mt-36 md:scroll-mt-20 bg-[#1a1c24] p-4 sm:p-6 rounded-xl border border-slate-800">
              <h2 className="text-lg sm:text-xl font-bold text-[#66FCF1] mb-4">Advantages & Disadvantages</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-[#1F2833] border border-emerald-800/60">
                  <h3 className="font-bold text-sm sm:text-base text-[#00e676] mb-2.5">Advantages</h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {data.advantages.map((adv, i) => <li key={i}>• {adv}</li>)}
                  </ul>
                </div>
                <div className="p-4 rounded-lg bg-[#1F2833] border border-amber-800/60">
                  <h3 className="font-bold text-sm sm:text-base text-amber-400 mb-2.5">Disadvantages</h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {data.disadvantages.map((dis, i) => <li key={i}>• {dis}</li>)}
                  </ul>
                </div>
              </div>
            </section>

            <section id="recent" className="scroll-mt-36 md:scroll-mt-20 bg-[#1a1c24] p-4 sm:p-6 rounded-xl border border-slate-800">
              <h2 className="text-lg sm:text-xl font-bold text-[#66FCF1] mb-4">Recent Improvements in AI</h2>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                {data.recentImprovements.map((rec, i) => (
                  <li key={i} className="p-3.5 rounded-lg bg-[#1F2833] border border-slate-700">
                    <span className="text-[#66FCF1] font-semibold mr-2">▲</span>
                    {rec}
                  </li>
                ))}
              </ul>
            </section>

            <section id="future" className="scroll-mt-36 md:scroll-mt-20 bg-[#1a1c24] p-4 sm:p-6 rounded-xl border border-slate-800">
              <h2 className="text-lg sm:text-xl font-bold text-[#66FCF1] mb-4">Future Scope of AI</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {data.futureScope.map((f, i) => (
                  <div key={i} className="p-3.5 sm:p-4 rounded-lg bg-[#1F2833] border border-slate-700 text-xs sm:text-sm text-slate-200 leading-relaxed">
                    <span className="text-[#00e676] font-bold mr-2">→</span>
                    {f}
                  </div>
                ))}
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
}