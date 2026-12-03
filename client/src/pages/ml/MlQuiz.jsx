import { useState } from 'react';
import axios from 'axios';
import Sidebar from '../../components/Sidebar';
import { downloadCertificatePNG } from '../ai/AiQuiz';

const ML_QUESTIONS = [
  {
    q: 'Which algorithm is an unsupervised clustering method used for customer segmentation?',
    options: ['Linear Regression', 'K-Means', 'Logistic Regression', 'Naive Bayes'],
    answer: 1,
  },
  {
    q: 'What does PCA (Principal Component Analysis) primarily achieve?',
    options: ['Hyperparameter Tuning', 'Dimensionality Reduction', 'Text Tokenization', 'Image Augmentation'],
    answer: 1,
  },
  {
    q: 'Which regularization method shrinks irrelevant feature weights all the way to zero?',
    options: ['L1 (Lasso)', 'L2 (Ridge)', 'Dropout', 'Batch Normalization'],
    answer: 0,
  },
  {
    q: 'Which ensemble algorithm builds decision trees sequentially to correct prior residual errors?',
    options: ['K-Nearest Neighbors', 'Gradient Boosting (XGBoost)', 'Isolation Forest', 'DBSCAN'],
    answer: 1,
  },
  {
    q: 'Why do we split data into training and testing sets in Machine Learning?',
    options: ['To increase dataset size', 'To evaluate generalization and detect overfitting', 'To remove missing values', 'To speed up GPU memory'],
    answer: 1,
  },
];

export default function MlQuiz({ user, token, onOpenAuth }) {
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);

  const handleSubmit = async () => {
    let correct = 0;
    ML_QUESTIONS.forEach((item, idx) => {
      if (answers[idx] === item.answer) correct++;
    });
    const score = Math.round((correct / ML_QUESTIONS.length) * 100);
    let certId = `AIML-ML-${Date.now().toString(36).toUpperCase()}`;

    if (score >= 80 && token) {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/auth/claim-certificate`,
        { track: 'ML', score },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const saved = res.data.certificates.find((c) => c.track === 'ML');
      if (saved) certId = saved.certificateId;
    }
    setResult({ score, correct, certId });
  };

  return (
    <div className="flex flex-col md:flex-row min-h-[calc(100vh-3.5rem)]">
      <Sidebar track="ML" />
      <main className="flex-1 p-5 sm:p-8 max-w-4xl mx-auto space-y-6">
        <div className="bg-[#1a1c24] border border-slate-800 rounded-xl p-6">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">ML Track Certification Quiz</h1>
          <p className="text-sm text-slate-400 mt-1">Score 80% or higher to unlock and download your ML Certificate.</p>
        </div>

        <div className="space-y-4">
          {ML_QUESTIONS.map((item, idx) => (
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
                        ? 'bg-[#66FCF1] text-slate-950 font-bold border-[#66FCF1]'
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
          className="px-6 py-3 rounded-xl bg-[#66FCF1] text-slate-950 font-extrabold text-sm hover:opacity-90 cursor-pointer"
        >
          Submit ML Quiz
        </button>

        {result && (
          <div className="bg-[#1F2833] border border-[#66FCF1] rounded-xl p-6 space-y-3">
            <h2 className="text-xl font-extrabold text-white">
              Your Score: {result.score}% ({result.correct}/{ML_QUESTIONS.length})
            </h2>
            {result.score >= 80 ? (
              user ? (
                <button
                  onClick={() => downloadCertificatePNG(user.name, 'ML', result.score, result.certId)}
                  className="px-4 py-2 rounded-lg bg-[#00e676] text-slate-950 font-bold text-xs cursor-pointer"
                >
                  ⬇ Download Official ML Certificate (PNG)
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