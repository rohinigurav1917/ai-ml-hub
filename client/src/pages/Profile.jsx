import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import CodeBlock from '../components/CodeBlock';
import { downloadCertificatePNG } from './ai/AiQuiz';

export default function Profile({ token, onLogout }) {
  const [profile, setProfile] = useState(null);
  const [copiedId, setCopiedId] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) return;
    axios
      .get(`${import.meta.env.VITE_API_URL}/auth/profile`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setProfile(res.data));
  }, [token]);

  if (!token) {
    return (
      <div className="max-w-xl mx-auto p-8 text-center">
        <h2 className="text-lg sm:text-xl font-bold text-white mb-2">Please Login to View Your Profile</h2>
        <Link to="/ai" className="text-sm text-[#00e676] underline">Return to Tutorials</Link>
      </div>
    );
  }

  if (!profile) return <p className="p-6 text-sm text-slate-400">Loading Profile...</p>;

  const aiDone = profile.completedCourses.filter((c) => c.category === 'AI').length;
  const mlDone = profile.completedCourses.filter((c) => c.category === 'ML').length;

  const copyVerifyLink = async (certId) => {
    const url = `${window.location.origin}/verify/${certId}`;
    await navigator.clipboard.writeText(url);
    setCopiedId(certId);
    setTimeout(() => setCopiedId(''), 2000);
  };

  const handleSignOut = () => {
    if (onLogout) onLogout();
    navigate('/ai');
  };

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-8 space-y-6 animate-fade-up">
      <div className="bg-[#1a1c24] border border-slate-800 rounded-xl p-4 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase text-[#00e676]">Learner Dashboard</span>
          <h1 className="text-xl sm:text-2xl font-extrabold text-white mt-1">{profile.name}</h1>
          <p className="text-xs sm:text-sm text-slate-400 break-all">{profile.email}</p>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="grid grid-cols-3 gap-2.5 sm:flex sm:gap-3">
            <div className="bg-[#1F2833] px-3 py-2.5 sm:px-4 sm:py-3 rounded-lg border border-slate-700 text-center">
              <p className="text-base sm:text-xl font-extrabold text-[#00e676]">{profile.xp || 20}</p>
              <p className="text-[11px] text-slate-400">XP</p>
            </div>
            <div className="bg-[#1F2833] px-3 py-2.5 sm:px-4 sm:py-3 rounded-lg border border-slate-700 text-center">
              <p className="text-base sm:text-xl font-extrabold text-amber-400">🔥 {profile.streakCount || 1}d</p>
              <p className="text-[11px] text-slate-400">Streak</p>
            </div>
            <div className="bg-[#1F2833] px-3 py-2.5 sm:px-4 sm:py-3 rounded-lg border border-slate-700 text-center">
              <p className="text-base sm:text-xl font-extrabold text-[#66FCF1]">{profile.completedCourses.length}/30</p>
              <p className="text-[11px] text-slate-400">Done</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSignOut}
            className="px-4 py-2.5 rounded-lg bg-red-950/60 hover:bg-red-900/70 text-red-300 border border-red-800/70 text-xs font-bold cursor-pointer transition text-center"
          >
            🚪 Sign Out
          </button>
        </div>
      </div>

      {/* Progress Bars */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-[#1a1c24] border border-slate-800 rounded-xl p-4 sm:p-5">
          <div className="flex justify-between text-xs font-bold mb-2">
            <span className="text-[#00e676]">AI Track Progress</span>
            <span className="text-slate-300">{aiDone} / 15 ({Math.round((aiDone / 15) * 100)}%)</span>
          </div>
          <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-[#00e676]" style={{ width: `${Math.min(100, (aiDone / 15) * 100)}%` }} />
          </div>
        </div>

        <div className="bg-[#1a1c24] border border-slate-800 rounded-xl p-4 sm:p-5">
          <div className="flex justify-between text-xs font-bold mb-2">
            <span className="text-[#66FCF1]">ML Track Progress</span>
            <span className="text-slate-300">{mlDone} / 15 ({Math.round((mlDone / 15) * 100)}%)</span>
          </div>
          <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-[#66FCF1]" style={{ width: `${Math.min(100, (mlDone / 15) * 100)}%` }} />
          </div>
        </div>
      </div>

      {/* Earned Certificates */}
      <section className="bg-[#1a1c24] border border-slate-800 rounded-xl p-4 sm:p-6">
        <h2 className="text-base sm:text-lg font-bold text-white mb-4">Earned Certificates</h2>
        {!profile.certificates || profile.certificates.length === 0 ? (
          <p className="text-xs sm:text-sm text-slate-400">
            No certificates earned yet. Pass the <Link to="/ai/quiz" className="text-[#00e676] underline">AI Quiz</Link> or{' '}
            <Link to="/ml/quiz" className="text-[#66FCF1] underline">ML Quiz</Link> with 80%+!
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {profile.certificates.map((cert, i) => (
              <div key={i} className="p-4 rounded-lg bg-[#1F2833] border border-[#00e676]/60 space-y-3">
                <div>
                  <span className="text-xs font-bold text-[#00e676]">{cert.track} Specialization • {cert.score}%</span>
                  <p className="text-xs font-mono text-slate-400 mt-0.5 break-all">{cert.certificateId}</p>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => downloadCertificatePNG(profile.name, cert.track, cert.score, cert.certificateId)}
                    className="px-3 py-2 rounded-lg bg-[#00e676] text-slate-950 font-bold text-xs cursor-pointer text-center"
                  >
                    ⬇ PNG
                  </button>
                  <button
                    type="button"
                    onClick={() => copyVerifyLink(cert.certificateId)}
                    className="px-3 py-2 rounded-lg bg-slate-800 text-[#66FCF1] border border-slate-600 font-bold text-xs cursor-pointer text-center"
                  >
                    {copiedId === cert.certificateId ? '✓ Copied!' : '🔗 Share Link'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Saved Projects */}
      <section className="bg-[#1a1c24] border border-slate-800 rounded-xl p-4 sm:p-6">
        <h2 className="text-base sm:text-lg font-bold text-white mb-4">Saved Projects</h2>
        {profile.bookmarkedProjects.length === 0 ? (
          <p className="text-xs sm:text-sm text-slate-400">No projects saved yet.</p>
        ) : (
          <div className="space-y-5">
            {profile.bookmarkedProjects.map((p) => (
              <div key={p._id} className="p-3.5 sm:p-4 rounded-lg bg-[#1F2833] border border-slate-700">
                <span className="text-xs font-bold text-[#66FCF1]">{p.category} • {p.difficulty}</span>
                <h3 className="text-sm sm:text-base font-bold text-white">{p.title}</h3>
                <CodeBlock title={p.title} language={p.language} code={p.sourceCode} />
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}