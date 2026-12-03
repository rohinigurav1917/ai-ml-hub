import { useState } from 'react';
import axios from 'axios';

export default function AiTutor() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Hi! Ask me any AI/ML concept or paste Python code to debug.' }
  ]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;
    const userMsg = input.trim();
    setMessages((prev) => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setLoading(true);
    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/tutor`, { prompt: userMsg });
      setMessages((prev) => [...prev, { role: 'bot', text: res.data.reply }]);
    } catch {
      setMessages((prev) => [...prev, { role: 'bot', text: 'Could not reach AI Tutor server.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {open ? (
        <div className="w-[calc(100vw-2rem)] sm:w-96 bg-[#1a1c24] border border-[#00e676] rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-fade-up">
          <div className="px-4 py-3 bg-[#1F2833] border-b border-slate-700 flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#00e676] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00e676] animate-ping" />
              AI/ML Study Tutor
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-slate-400 hover:text-white text-xs cursor-pointer"
            >
              ✕
            </button>
          </div>

          <div className="p-3.5 h-64 sm:h-72 overflow-y-auto space-y-2.5 text-xs">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`p-2.5 rounded-xl whitespace-pre-wrap wrap-break-word leading-relaxed animate-fade-up ${
                  m.role === 'user'
                    ? 'bg-[#00e676] text-slate-950 font-medium ml-8'
                    : 'bg-[#1F2833] text-slate-200 mr-6 border border-slate-700'
                }`}
              >
                {m.text}
              </div>
            ))}
            {loading && <p className="text-slate-400 italic animate-pulse">Thinking...</p>}
          </div>

          <form onSubmit={sendMessage} className="p-2.5 border-t border-slate-800 flex gap-2 bg-[#12141b]">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about RAG, XGBoost, errors..."
              className="flex-1 min-w-0 px-3 py-2 rounded-lg bg-[#1F2833] text-xs text-white focus:outline-none focus:ring-1 focus:ring-[#00e676]"
            />
            <button
              type="submit"
              className="px-3.5 py-2 rounded-lg bg-[#00e676] text-slate-950 font-bold text-xs shrink-0 active:scale-95 transition cursor-pointer"
            >
              Ask
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="relative px-4 py-3 rounded-full bg-[#00e676] text-slate-950 font-extrabold text-xs shadow-lg shadow-emerald-950/60 hover:scale-105 active:scale-95 transition cursor-pointer flex items-center gap-2"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-slate-950 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-slate-950" />
          </span>
          <span>Ask AI Tutor</span>
        </button>
      )}
    </div>
  );
}