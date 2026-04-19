import { useTheme } from '../contexts/ThemeContext.jsx';
import { Icon } from '../components/Icon.jsx';

const INTENT_OPTIONS = [
  {
    id:    'quick',
    label: 'Algo Rápido',
    sub:   'En menos de 30 min',
    icon:  'zap',
    bg:    'bg-blue-100',
    text:  'text-blue-600',
  },
  {
    id:    'elaborated',
    label: 'Algo Elaborado',
    sub:   'Para disfrutar el proceso',
    icon:  'coffee',
    bg:    'bg-purple-100',
    text:  'text-purple-600',
  },
  {
    id:    'balanced',
    label: 'Algo Balanceado',
    sub:   'Nutritivo y saludable',
    icon:  'heart',
    bg:    'bg-green-100',
    text:  'text-green-600',
  },
];

export function IntentView({ onIntentSelect }) {
  const { isDark } = useTheme();

  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-8 text-center">
      <div className="bg-orange-500 p-5 rounded-[2rem] mb-6 shadow-2xl shadow-orange-500/30 text-white">
        <Icon name="chef" size={48} />
      </div>
      <h1 className="text-3xl font-black mb-2 uppercase tracking-tighter italic">
        ¿Qué cocinamos hoy?
      </h1>

      <div className="grid gap-4 w-full max-w-sm mt-8">
        {INTENT_OPTIONS.map(opt => (
          <button
            key={opt.id}
            onClick={() => onIntentSelect(opt.id)}
            className={`p-6 border-2 rounded-[2rem] transition-all flex items-center gap-5 text-left active:scale-95 ${
              isDark ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200 shadow-sm'
            }`}
          >
            <div className={`p-3 rounded-2xl shrink-0 ${opt.bg} ${opt.text}`}>
              <Icon name={opt.icon} />
            </div>
            <div>
              <span className="block font-black text-lg leading-none">{opt.label}</span>
              <span className="text-xs opacity-60 font-bold uppercase tracking-tighter">{opt.sub}</span>
            </div>
          </button>
        ))}
      </div>
    </main>
  );
}
