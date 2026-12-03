import { useState } from 'react';
import axios from 'axios';
import Sidebar from '../../components/Sidebar';

const AI_QUESTIONS = [
  {
    q: 'Which mechanism allows Transformer models to weigh the importance of different words in a sequence?',
    options: ['Convolutional Pooling', 'Self-Attention', 'K-Means Clustering', 'A* Heuristic'],
    answer: 1,
  },
  {
    q: 'What does RAG stand for in modern Large Language Model applications?',
    options: ['Recursive Attention Graph', 'Retrieval-Augmented Generation', 'Random Agent Gradient', 'Reinforced Auto-Grammar'],
    answer: 1,
  },
  {
    q: 'Which technique freezes base LLM weights and trains small low-rank adapter matrices?',
    options: ['LoRA', 'TF-IDF', 'Minimax Pruning', 'DBSCAN'],
    answer: 0,
  },
  {
    q: 'Which tool is specifically designed to run open-source LLMs locally on your computer?',
    options: ['Pandas', 'Ollama', 'Optuna', 'NumPy'],
    answer: 1,
  },
  {
    q: 'In adversarial game-playing AI (like Tic-Tac-Toe), which algorithm evaluates optimal moves?',
    options: ['Minimax', 'Ridge Regression', 'PCA', 'One-Hot Encoding'],
    answer: 0,
  },
];

export function downloadCertificatePNG(userName, track, score, certId) {
  const canvas = document.createElement('canvas');
  canvas.width = 1000;
  canvas.height = 680;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#12141b';
  ctx.fillRect(0, 0, 1000, 680);

  ctx.strokeStyle = track === 'AI' ? '#00e676' : '#66FCF1';
  ctx.lineWidth = 10;
  ctx.strokeRect(30, 30, 940, 620);

  ctx.fillStyle = '#66FCF1';
  ctx.font = 'bold 22px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('AI/ML HUB • OFFICIAL CERTIFICATION', 500, 110);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 46px sans-serif';
  ctx.fillText('Certificate of Achievement', 500, 185);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '20px sans-serif';
  ctx.fillText('This certifies that', 500, 250);

  ctx.fillStyle = '#00e676';
  ctx.font = 'bold 42px sans-serif';
  ctx.fillText(userName, 500, 315);

  ctx.fillStyle = '#e2e8f0';
  ctx.font = '22px sans-serif';
  const trackFull = track === 'AI' ? 'Artificial Intelligence (AI) Specialization' : 'Machine Learning (ML) Specialization';
  ctx.fillText(`has successfully passed the ${trackFull}`, 500, 385);
  ctx.fillText(`with a verified assessment score of ${score}%.`, 500, 425);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '16px monospace';
  ctx.fillText(`Certificate ID: ${certId}  •  Issued: ${new Date().toLocaleDateString()}`, 500, 550);

  const link = document.createElement('a');
  link.download = `${track}_Certificate_${userName.replace(/\s+/g, '_')}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

export default function AiQuiz({ user, token, onOpenAuth }) {
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);

  const handleSubmit = async () => {
    let correct = 0;
    AI_QUESTIONS.forEach((item, idx) => {
      if (answers[idx] === item.answer) correct++;
    });
    const score = Math.round((correct / AI_QUESTIONS.length) * 100);
    let certId = `AIML-AI-${Date.now().toString(36).toUpperCase()}`;

    if (score >= 80 && token) {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/auth/claim-certificate`,
        { track: 'AI', score },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const saved = res.data.certificates.find((c) => c.track === 'AI');
      if (saved) certId = saved.certificateId;
    }
    setResult({ score, correct, certId });
  };

  return (
    <div className="flex flex-col md:flex-row min-h-[calc(100vh-3.5rem)]">
      <Sidebar track="AI" />
      <main className="flex-1 p-5 sm:p-8 max-w-4xl mx-auto space-y-6">
        <div className="bg-[#1a1c24] border border-slate-800 rounded-xl p-6">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">AI Track Certification Quiz</h1>
          <p className="text-sm text-slate-400 mt-1">Score 80% or higher to unlock and download your AI Certificate.</p>
        </div>

        <div className="space-y-4">
          {AI_QUESTIONS.map((item, idx) => (
            <div key={idx} className="bg-[#1a1c24] border border-slate-800 rounded-xl p-5">
              <p className="font-bold text-white text-sm sm:text-base mb-3">
                {idx + 1}. {item.q}
              </p>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {item.options.map((opt, optIdx) => (
                  <button
                    key={optIdx}
                    onClick={() => setAnswers({ ...answers, [idx]: optIdx })}
                    className={`text-left px-3.5 py-2.5 rounded-lg text-xs sm:text-sm border transition cursor-pointer ${
                      answers[idx] === optIdx
                        ? 'bg-[#00e676] text-slate-950 font-bold border-[#00e676]'
                        : 'bg-[#1F2833] text-slate-300 border-slate-700 hover:border-slate-500'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={handleSubmit}
          className="px-6 py-3 rounded-xl bg-[#00e676] text-slate-950 font-extrabold text-sm hover:opacity-90 cursor-pointer"
        >
          Submit AI Quiz
        </button>

        {result && (
          <div className="bg-[#1F2833] border border-[#00e676] rounded-xl p-6 space-y-3">
            <h2 className="text-xl font-extrabold text-white">
              Your Score: {result.score}% ({result.correct}/{AI_QUESTIONS.length})
            </h2>
            {result.score >= 80 ? (
              user ? (
                <button
                  onClick={() => downloadCertificatePNG(user.name, 'AI', result.score, result.certId)}
                  className="px-4 py-2 rounded-lg bg-[#66FCF1] text-slate-950 font-bold text-xs cursor-pointer"
                >
                  ⬇ Download Official AI Certificate (PNG)
                </button>
              ) : (
                <button onClick={onOpenAuth} className="text-xs text-[#66FCF1] underline cursor-pointer">
                  Login to save & download your certificate
                </button>
              )
            ) : (
              <p className="text-xs text-amber-300">Score at least 80% (4/5) to unlock the certificate. Try again!</p>
            )}
          </div>
        )}
      </main>
    </div>
  );
}