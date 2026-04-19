import { useTheme } from '../contexts/ThemeContext.jsx';
import { getDifficultyStyles, LEVEL_CONFIG } from '../utils/helpers.js';
import { Icon } from '../components/Icon.jsx';

export function DetailView({ recipe, userLevel, onBack }) {
  const { isDark } = useTheme();
  const steps      = recipe.steps[userLevel] ?? recipe.steps.beginner;
  const levelLabel = LEVEL_CONFIG[userLevel]?.label ?? 'Principiante';

  return (
    <article>
      {/* Hero con imagen */}
      <div className="relative h-72">
        <button
          onClick={onBack}
          aria-label="Volver a la lista de recetas"
          className="absolute top-6 left-6 z-30 bg-white p-3 rounded-2xl shadow-xl text-slate-900 active:scale-90 transition-transform hover:scale-110"
        >
          <Icon name="back" size={20} />
        </button>

        <img src={recipe.image} alt={recipe.title} className="w-full h-full object-cover" />

        <div
          className={`absolute inset-0 bg-gradient-to-t ${
            isDark ? 'from-slate-950 via-slate-950/50' : 'from-white via-white/30'
          } to-transparent`}
        />

        <div className="absolute bottom-6 left-6 right-6">
          <span
            className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase shadow-lg mb-2 inline-block ${getDifficultyStyles(recipe.difficulty, isDark)}`}
          >
            Dificultad {recipe.difficulty}
          </span>
          <h2 className="text-3xl font-black leading-tight drop-shadow-sm">{recipe.title}</h2>
        </div>
      </div>

      <div className="p-6 max-w-2xl mx-auto">
        {/* Dato científico */}
        <div
          className={`p-5 mb-10 rounded-[2rem] border-l-8 border-orange-500 shadow-lg ${
            isDark ? 'bg-slate-900' : 'bg-orange-50'
          }`}
        >
          <div className="flex items-center gap-2 mb-2 text-orange-600 font-black text-[10px] uppercase tracking-widest">
            <Icon name="info" size={14} />
            Dato de Experto
          </div>
          <p className={`text-sm italic font-bold leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-800'}`}>
            "{recipe.science}"
          </p>
        </div>

        {/* Ingredientes */}
        <section className="mb-10" aria-label="Ingredientes">
          <h3 className="text-xl font-black mb-6 flex items-center gap-3 text-orange-500 uppercase tracking-tighter">
            <Icon name="utensils" size={24} />
            Ingredientes y Sazón
          </h3>
          <div className="grid gap-2">
            {recipe.ingredientsDetail.map((ing, i) => (
              <div
                key={i}
                className={`flex justify-between items-center p-4 rounded-2xl border ${
                  isDark ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-100 shadow-sm'
                }`}
              >
                <span className="text-sm font-bold opacity-80">{ing.item}</span>
                <span
                  className={`px-4 py-1.5 rounded-xl text-xs font-black shadow-sm ${
                    isDark ? 'bg-slate-800 text-orange-400' : 'bg-white text-orange-600'
                  }`}
                >
                  {ing.amount}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Pasos */}
        <section className="mb-12" aria-label="Instrucciones paso a paso">
          <h3 className="text-xl font-black mb-6 flex items-center gap-3 text-orange-500 uppercase tracking-tighter">
            Instrucciones ({levelLabel})
          </h3>
          <ol className="space-y-8">
            {steps.map((step, i) => (
              <li key={i} className="flex gap-6 group">
                <div
                  aria-label={`Paso ${i + 1}`}
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black shrink-0 text-xl border-b-4 transition-all ${
                    isDark
                      ? 'bg-slate-900 border-slate-800 text-slate-500'
                      : 'bg-white border-slate-200 text-slate-400 group-hover:bg-orange-500 group-hover:text-white group-hover:border-orange-600 shadow-md'
                  }`}
                >
                  {i + 1}
                </div>
                <p className={`flex-1 pt-2 text-md font-bold leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-800'}`}>
                  {step}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <button
          onClick={onBack}
          className="w-full bg-orange-500 text-white font-black py-6 rounded-[2.5rem] shadow-[0_20px_40px_rgba(249,115,22,0.3)] hover:bg-orange-600 active:scale-95 transition-all uppercase flex items-center justify-center gap-3"
        >
          <Icon name="check" size={24} />
          ¡Receta Finalizada!
        </button>
      </div>
    </article>
  );
}
