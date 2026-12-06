// src/components/LoadingScreen.jsx
import { useEffect, useState } from 'react';
import { Code2 } from 'lucide-react';

export default function LoadingScreen() {
  const [hiding, setHiding] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setHiding(true), 1500);
    const t2 = setTimeout(() => setHidden(true), 2000);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  if (hidden) return null;

  return (
    <div
      className={`loading-screen flex-col ${hiding ? 'hidden' : ''}`}
      aria-hidden="true"
    >
      {/* Animated Avatar */}
      <div className="relative">
        <div className="w-20 h-20 rounded-full p-1 bg-gradient-to-br from-blue-600 to-violet-600 shadow-2xl shadow-blue-500/40">
          <img
            src="/profile.png"
            alt="Y Soam"
            className="w-full h-full object-cover object-top rounded-full"
          />
        </div>
        <div className="absolute -inset-2 rounded-full border-2 border-blue-500/30 animate-ping pointer-events-none" />
      </div>

      <div className="mt-6 text-center">
        <div className="text-2xl font-black gradient-text mb-1">Y SOAM</div>
        <div className="text-slate-400 text-sm font-mono">Full-Stack Developer</div>
      </div>

      {/* Loading bar */}
      <div className="mt-8 w-40 h-1 rounded-full bg-slate-800 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-blue-500 to-violet-500 rounded-full transition-all duration-1000"
          style={{ width: hiding ? '100%' : '60%' }}
        />
      </div>
    </div>
  );
}

