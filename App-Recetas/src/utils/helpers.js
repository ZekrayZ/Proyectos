export const LEVEL_CYCLE = ['beginner', 'intermediate', 'expert'];

export const LEVEL_CONFIG = {
  beginner:     { label: 'Principiante', color: 'bg-green-600 text-white border-green-700' },
  intermediate: { label: 'Intermedio',   color: 'bg-yellow-500 text-black border-yellow-600' },
  expert:       { label: 'Experto',      color: 'bg-red-600 text-white border-red-700' },
};

export const DIFFICULTY_WEIGHT = { Baja: 1, Media: 2, Alta: 3 };

export const INTENT_ADJECTIVES = {
  quick:      'Rápido',
  elaborated: 'Elaborado',
  balanced:   'Balanceado',
};

export function getDifficultyStyles(difficulty, isDark) {
  const styles = {
    Baja:  isDark
      ? 'bg-green-900/40 text-green-400 border-green-800'
      : 'bg-green-100 text-green-900 border-green-200 font-black',
    Media: isDark
      ? 'bg-yellow-900/40 text-yellow-400 border-yellow-800'
      : 'bg-yellow-100 text-yellow-900 border-yellow-200 font-black',
    Alta:  isDark
      ? 'bg-red-900/40 text-red-400 border-red-800'
      : 'bg-red-100 text-red-900 border-red-200 font-black',
  };
  return styles[difficulty] ?? styles.Baja;
}
