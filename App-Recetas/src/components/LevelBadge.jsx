import { LEVEL_CONFIG } from '../utils/helpers.js';

export function LevelBadge({ level, onToggle }) {
  const { label, color } = LEVEL_CONFIG[level] ?? LEVEL_CONFIG.beginner;

  return (
    <button
      onClick={onToggle}
      aria-label={`Nivel actual: ${label}. Presiona para cambiar.`}
      className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase shadow-lg border-b-4 transition-all active:translate-y-1 active:border-b-0 ${color}`}
    >
      {label}
    </button>
  );
}
