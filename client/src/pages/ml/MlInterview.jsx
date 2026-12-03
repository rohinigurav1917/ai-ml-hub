import { useState } from 'react';
import Sidebar from '../../components/Sidebar';

const ML_CARDS = [
  { q: 'Explain the Bias-Variance Tradeoff.', a: 'High bias causes underfitting (model is too simple). High variance causes overfitting (model memorizes training noise). Optimal models balance both.' },
  { q: 'Difference between Bagging (Random Forest) and Boosting (XGBoost)?', a: 'Bagging trains independent trees in parallel on bootstrap samples to reduce variance. Boosting trains trees sequentially where each tree corrects prior errors to reduce bias.' },
  { q: 'Why is feature scaling required for k-NN and SVM, but not Decision Trees?', a: 'k-NN and SVM rely on Euclidean distances/dot products dominated by large-magnitude features. Decision Trees split on feature thresholds independently.' },
  { q: 'When should you use F1-Score instead of Accuracy?', a: 'On imbalanced datasets (e.g., 99% non-fraud, 1% fraud), where predicting the majority class gives 99% accuracy while missing all fraud cases.' },
  { q: 'What is Data Leakage and how do you prevent it?', a: 'When information from the test set leaks into training (e.g., fitting StandardScaler before train_test_split). Always wrap preprocessing inside a Scikit-Learn Pipeline.' },
  { q: 'L1 (Lasso) vs. L2 (Ridge) Regularization?', a: 'L1 adds absolute weight penalties and drives weak feature coefficients to zero (feature selection). L2 adds squared penalties and shrinks weights smoothly.' },
];

export default function MlInterview() {
  const [flipped, setFlipped] = useState({});

  return (
    <div className="flex flex-col md:flex-row min-h-[calc(100vh-3.5rem)]">
      <Sidebar track="ML" />
      <main className="flex-1 w-full p-4 sm:p-8 max-w-5xl mx-auto space-y-6 animate-fade-up">
        <div className="bg-[#1a1c24] border border-slate-800 rounded-xl p-5 sm:p-6">
          <h1 className="text-xl sm:text-3xl font-extrabold text-white">ML Interview Flashcards & Cheat Sheet</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">Tap any card to flip it in 3D and reveal the interview-ready answer.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {ML_CARDS.map((card, i) => (
            <div
              key={i}
              onClick={() => setFlipped((prev) => ({ ...prev, [i]: !prev[i] }))}
              className="perspective-1000 h-48 cursor-pointer select-none"
            >
              <div className={`relative w-full h-full preserve-3d ${flipped[i] ? 'rotate-y-180' : ''}`}>
                <div className="absolute inset-0 backface-hidden p-5 rounded-xl bg-[#1a1c24] border border-slate-800 hover:border-[#66FCF1] flex flex-col justify-between transition-colors">
                  <span className="text-xs font-bold uppercase text-[#66FCF1]">Question #{i + 1}</span>
                  <p className="text-sm sm:text-base font-semibold text-white leading-relaxed">{card.q}</p>
                  <span className="text-[11px] text-slate-400">Tap to flip ↻</span>
                </div>

                <div className="absolute inset-0 backface-hidden rotate-y-180 p-5 rounded-xl bg-[#1F2833] border border-[#66FCF1] flex flex-col justify-between">
                  <span className="text-xs font-bold uppercase text-[#00e676]">Answer</span>
                  <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">{card.a}</p>
                  <span className="text-[11px] text-[#66FCF1]">Tap to see question ↺</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}