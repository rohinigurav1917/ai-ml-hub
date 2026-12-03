import { useState } from 'react';
import axios from 'axios';

export default function ExerciseBox({
  exerciseId,
  title,
  prompt,
  codeBefore,
  codeAfter,
  expectedAnswer,
  hint,
  user,
  token,
  completedExercises,
  onComplete,
  onOpenAuth,
}) {
  const [answer, setAnswer] = useState('');
  const [status, setStatus] = useState(null);
  const [showHint, setShowHint] = useState(false);

  const isSolved = completedExercises?.includes(exerciseId);

  const checkAnswer = async () => {
    const cleanUser = answer.trim().replace(/\s+/g, '');
    const cleanExpected = expectedAnswer.trim().replace(/\s+/g, '');
    if (cleanUser === cleanExpected) {
      setStatus('correct');
      if (user && token && !isSolved) {
        const res = await axios.post(
          `${import.meta.env.VITE_API_URL}/auth/complete-exercise`,
          { exerciseId },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        onComplete(res.data.completedExercises, res.data.xp);
      }
    } else {
      setStatus('wrong');
    }
  };

  return (
    <div
      className={`bg-[#1F2833] border rounded-xl p-4 sm:p-5 space-y-3.5 transition-all duration-300 ${
        status === 'correct' || isSolved
          ? 'border-[#00e676] shadow-lg shadow-emerald-950/40'
          : status === 'wrong'
          ? 'border-red-500 animate-shake'
          : 'border-slate-700'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-bold uppercase tracking-wider text-[#00e676]">
          ⚡ Exercise • {title}
        </span>
        {(isSolved || status === 'correct') && (
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-900/80 text-[#00e676] animate-fade-up">
            ✓ Solved (+25 XP)
          </span>
        )}
      </div>

      <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{prompt}</p>

      <div className="bg-[#12141b] p-3.5 sm:p-4 rounded-lg border border-slate-800 font-mono text-xs sm:text-sm text-slate-200 overflow-x-auto">
        <div className="whitespace-pre-wrap wrap-break-word leading-relaxed">
          {codeBefore}
          <input
            type="text"
            value={answer}
            onChange={(e) => {
              setAnswer(e.target.value);
              setStatus(null);
            }}
            onKeyDown={(e) => e.key === 'Enter' && checkAnswer()}
            placeholder="answer"
            className="mx-1 my-1 w-24 sm:w-32 px-2 py-1 rounded bg-slate-800 border border-[#66FCF1] text-[#00e676] text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#00e676]/40 transition"
          />
          {codeAfter}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={checkAnswer}
          className="flex-1 sm:flex-none px-4 py-2 rounded-lg bg-[#00e676] text-slate-950 font-bold text-xs cursor-pointer hover:opacity-90 active:scale-95 transition"
        >
          Submit Answer »
        </button>
        <button
          type="button"
          onClick={() => setShowHint((prev) => !prev)}
          className="px-3.5 py-2 rounded-lg bg-slate-800 text-slate-300 text-xs border border-slate-600 hover:border-slate-400 active:scale-95 transition cursor-pointer"
        >
          {showHint ? 'Hide Hint' : '💡 Hint'}
        </button>
        {!user && status === 'correct' && (
          <button
            type="button"
            onClick={onOpenAuth}
            className="w-full sm:w-auto text-left text-xs text-[#66FCF1] underline cursor-pointer"
          >
            Login to save +25 XP!
          </button>
        )}
      </div>

      {showHint && <p className="text-xs text-amber-300 animate-fade-up">💡 Hint: {hint}</p>}
      {status === 'correct' && <p className="text-xs font-bold text-[#00e676] animate-fade-up">🎉 Correct! Great job.</p>}
      {status === 'wrong' && <p className="text-xs font-bold text-red-400">Not quite—check syntax and try again.</p>}
    </div>
  );
}