import { useEffect, useState } from 'react';

export default function XpCelebration({ event }) {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    if (!event) return;
    const colors = ['#00e676', '#66FCF1', '#facc15', '#38bdf8', '#f472b6'];
    const burst = Array.from({ length: 24 }, (_, i) => {
      const angle = (Math.PI * 2 * i) / 24;
      const velocity = 70 + Math.random() * 90;
      return {
        id: `${event.id}-${i}`,
        color: colors[i % colors.length],
        dx: `${Math.cos(angle) * velocity}px`,
        dy: `${Math.sin(angle) * velocity - 30}px`,
      };
    });
    setParticles(burst);
    const timer = setTimeout(() => setParticles([]), 1200);
    return () => clearTimeout(timer);
  }, [event]);

  if (!event) return null;

  return (
    <>
      {/* Confetti Burst at Screen Center-Top */}
      <div className="fixed top-28 left-1/2 -translate-x-1/2 pointer-events-none z-50">
        {particles.map((p) => (
          <span
            key={p.id}
            className="confetti-piece"
            style={{
              backgroundColor: p.color,
              '--dx': p.dx,
              '--dy': p.dy,
            }}
          />
        ))}
      </div>

      {/* Floating +XP Pill */}
      <div
        key={event.id}
        className="fixed top-20 right-4 sm:right-8 z-50 animate-xp-toast pointer-events-none"
      >
        <div className="px-4 py-2 rounded-full bg-[#1a1c24] border-2 border-[#00e676] shadow-xl flex items-center gap-2">
          <span className="text-base">⚡</span>
          <span className="text-xs sm:text-sm font-extrabold text-[#00e676]">
            {event.label}
          </span>
        </div>
      </div>
    </>
  );
}