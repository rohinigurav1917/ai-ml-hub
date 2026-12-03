import { useState } from 'react';
import Sidebar from '../../components/Sidebar';

const AI_CARDS = [
  { q: 'What is the difference between Narrow AI, AGI, and ASI?', a: 'Narrow AI (ANI) excels at one specific task (e.g., chess, translation). AGI matches human-level reasoning across domains. ASI surpasses human intellect across all fields.' },
  { q: 'How does RAG reduce LLM hallucinations?', a: 'Retrieval-Augmented Generation fetches verified external documents from a vector database at query time and injects them into the LLM context window.' },
  { q: 'What is Temperature in LLM generation?', a: 'A softmax scaling hyperparameter (0.0 to 1.5+). Lower values produce deterministic, factual answers; higher values increase creativity and token diversity.' },
  { q: 'Explain Embeddings in 2 sentences.', a: 'Embeddings map text, images, or audio into dense numerical vectors where semantically similar items sit close together in vector space (measured via cosine similarity).' },
  { q: 'What is LoRA (Low-Rank Adaptation)?', a: 'A Parameter-Efficient Fine-Tuning (PEFT) method that freezes original model weights and trains tiny rank-decomposition matrices, slashing GPU VRAM usage.' },
  { q: 'When should you use an AI Agent vs. a simple LLM prompt?', a: 'Use an AI Agent when the task requires multi-step planning, calling external APIs/tools, querying databases, and iterating based on tool outputs.' },
];

export default function AiInterview() {
  const [flipped, setFlipped] = useState({});

  return (
    <div className="flex flex-col md:flex-row min-h-[calc(100vh-3.5rem)]">
      <Sidebar track="AI" />
      <main className="flex-1 w-full p-4 sm:p-8 max-w-5xl mx-auto space-y-6 animate-fade-up">
        <div className="bg-[#1a1c24] border border-slate-800 rounded-xl p-5 sm:p-6">
          <h1 className="text-xl sm:text-3xl font-extrabold text-white">AI Interview Flashcards & Viva Prep</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">Tap any card to flip it in 3D and reveal the interview-ready answer.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {AI_CARDS.map((card, i) => (
            <div
              key={i}
              onClick={() => setFlipped((prev) => ({ ...prev, [i]: !prev[i] }))}
              className="perspective-1000 h-48 cursor-pointer select-none"
            >
              <div className={`relative w-full h-full preserve-3d ${flipped[i] ? 'rotate-y-180' : ''}`}>
                {/* Front Face (Question) */}
                <div className="absolute inset-0 backface-hidden p-5 rounded-xl bg-[#1a1c24] border border-slate-800 hover:border-[#00e676] flex flex-col justify-between transition-colors">
                  <span className="text-xs font-bold uppercase text-[#00e676]">Question #{i + 1}</span>
                  <p className="text-sm sm:text-base font-semibold text-white leading-relaxed">{card.q}</p>
                  <span className="text-[11px] text-slate-400">Tap to flip ↻</span>
                </div>

                {/* Back Face (Answer) */}
                <div className="absolute inset-0 backface-hidden rotate-y-180 p-5 rounded-xl bg-[#1F2833] border border-[#00e676] flex flex-col justify-between">
                  <span className="text-xs font-bold uppercase text-[#66FCF1]">Answer</span>
                  <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">{card.a}</p>
                  <span className="text-[11px] text-[#00e676]">Tap to see question ↺</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}