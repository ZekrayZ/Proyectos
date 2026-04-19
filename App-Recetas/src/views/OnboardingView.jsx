import { useTheme } from '../contexts/ThemeContext.jsx';
import { LEVEL_CONFIG, LEVEL_CYCLE } from '../utils/helpers.js';

const LEVEL_DOT = {
  beginner:     'bg-green-500',
  intermediate: 'bg-yellow-500',
  expert:       'bg-red-500',
};

export function OnboardingView({ onLevelSelect }) {
  const { isDark } = useTheme();

  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-8 text-center">
      <h1 className="text-4xl font-black mb-4 uppercase tracking-tighter italic">Tu Nivel</h1>
      <p className="opacity-70 mb-10 max-w-xs">
        Ajustaremos la sal, aceites y pasos para tu experiencia.
      </p>

      <div className="grid gap-4 w-full max-w-sm">
        {LEVEL_CYCLE.map(level => (
          <button
            key={level}
            onClick={() => onLevelSelect(level)}
            className={`p-6 border-2 rounded-[2rem] transition-all text-left flex items-center gap-4 active:scale-95 ${
              isDark ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200 shadow-sm'
            }`}
          >
            <div className={`w-4 h-4 rounded-full shrink-0 ${LEVEL_DOT[level]}`} aria-hidden="true" />
            <span className="font-black text-xl">{LEVEL_CONFIG[level].label}</span>
          </button>
        ))}
      </div>
    </main>
  );
}
