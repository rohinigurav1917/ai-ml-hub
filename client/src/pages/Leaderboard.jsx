import { useEffect, useState } from 'react';
import axios from 'axios';

export default function Leaderboard() {
  const [leaders, setLeaders] = useState([]);

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}/auth/leaderboard`).then((res) => setLeaders(res.data));
  }, []);

  const getBadge = (xp) => {
    if (xp >= 500) return '🏆 Grandmaster AI Architect';
    if (xp >= 250) return '🚀 Neural Network Builder';
    if (xp >= 100) return '⚡ ML Practitioner';
    return '🌱 AI Explorer';
  };

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-8 space-y-5">
      <div className="bg-[#1a1c24] border border-slate-800 rounded-xl p-4 sm:p-6">
        <h1 className="text-xl sm:text-3xl font-extrabold text-white">🏆 Global XP Leaderboard</h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1 leading-relaxed">
          Earn XP by completing courses (+50 XP), solving Python exercises (+25 XP), saving projects (+20 XP), and earning certificates (+100 XP).
        </p>
      </div>

      {/* Mobile Stacked Rank Cards */}
      <div className="sm:hidden space-y-2.5">
        {leaders.map((u, idx) => (
          <div key={u._id} className="p-3.5 rounded-xl bg-[#1a1c24] border border-slate-800 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <span className="text-sm font-extrabold text-[#66FCF1] shrink-0">#{idx + 1}</span>
              <div className="min-w-0">
                <p className="text-sm font-bold text-white truncate">{u.name}</p>
                <p className="text-[11px] text-slate-400 truncate">{getBadge(u.xp || 20)}</p>
              </div>
            </div>
            <div className="text-right shrink-0">
              <p className="text-sm font-extrabold text-[#00e676]">{u.xp || 20} XP</p>
              <p className="text-[11px] text-amber-400">🔥 {u.streakCount || 1}d</p>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Table */}
      <div className="hidden sm:block bg-[#1a1c24] border border-slate-800 rounded-xl overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#1F2833] text-slate-300 uppercase text-xs">
            <tr>
              <th className="p-3.5">Rank</th>
              <th className="p-3.5">Learner</th>
              <th className="p-3.5">Badge</th>
              <th className="p-3.5">Streak</th>
              <th className="p-3.5 text-right">XP</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {leaders.map((u, idx) => (
              <tr key={u._id} className="hover:bg-[#1F2833]/50">
                <td className="p-3.5 font-extrabold text-[#66FCF1]">#{idx + 1}</td>
                <td className="p-3.5 font-bold text-white">{u.name}</td>
                <td className="p-3.5 text-xs text-slate-300">{getBadge(u.xp || 20)}</td>
                <td className="p-3.5 text-xs text-amber-400">🔥 {u.streakCount || 1}d</td>
                <td className="p-3.5 text-right font-extrabold text-[#00e676]">{u.xp || 20} XP</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}