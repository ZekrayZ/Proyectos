import { useTheme } from '../contexts/ThemeContext.jsx';
import { getDifficultyStyles } from '../utils/helpers.js';
import { Icon } from './Icon.jsx';

export function RecipeCard({ recipe, onClick }) {
  const { isDark } = useTheme();

  return (
    <article
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && onClick()}
      className={`flex rounded-[2rem] overflow-hidden shadow-md border transition-all active:scale-95 cursor-pointer hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-orange-500 ${
        isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-50'
      }`}
    >
      <img
        src={recipe.image}
        alt={recipe.title}
        className="w-24 h-24 object-cover shrink-0"
        loading="lazy"
      />
      <div className="p-4 flex flex-col justify-center flex-1 overflow-hidden">
        <h3 className="text-md font-black truncate">{recipe.title}</h3>
        <div className="flex items-center gap-3 mt-2 uppercase text-[9px] font-black">
          <span className={`px-2 py-1 rounded-md border ${getDifficultyStyles(recipe.difficulty, isDark)}`}>
            {recipe.difficulty}
          </span>
          <span className={`flex items-center gap-1 ${isDark ? 'text-slate-400' : 'text-slate-800'}`}>
            <Icon name="clock" size={12} className="text-orange-500" />
            {recipe.prepTime}
          </span>
        </div>
      </div>
    </article>
  );
}
