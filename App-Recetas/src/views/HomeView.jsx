import { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext.jsx';
import { useRecipeFilter } from '../hooks/useRecipeFilter.js';
import { RecipeCard } from '../components/RecipeCard.jsx';
import { SearchBar } from '../components/SearchBar.jsx';
import { LevelBadge } from '../components/LevelBadge.jsx';
import { Icon } from '../components/Icon.jsx';
import { INTENT_ADJECTIVES } from '../utils/helpers.js';

export function HomeView({ userLevel, userIntent, onLevelToggle, onIntentChange, onRecipeSelect }) {
  const { isDark, toggle: toggleTheme } = useTheme();
  const [searchTerm, setSearchTerm]     = useState('');
  const [searchMode, setSearchMode]     = useState('name');

  const recipes = useRecipeFilter({ searchTerm, searchMode, userLevel, userIntent });

  return (
    <div className="min-h-screen">
      <header
        className={`p-5 sticky top-0 z-40 backdrop-blur-xl border-b ${
          isDark ? 'bg-slate-950/95 border-slate-800' : 'bg-white/95 border-slate-100'
        }`}
      >
        <div className="flex justify-between items-center mb-6">
          <button
            onClick={onIntentChange}
            className="flex items-center gap-2 active:scale-95 transition-transform"
            aria-label="Cambiar objetivo de cocina"
          >
            <div className="bg-orange-500 text-white p-2 rounded-xl">
              <Icon name="rotate" size={14} />
            </div>
            <div className="flex flex-col text-left">
              <span className={`text-[10px] font-black uppercase tracking-widest ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                Tu objetivo: Algo
              </span>
              <span className={`text-sm font-black capitalize leading-none ${isDark ? 'text-orange-400' : 'text-slate-900'}`}>
                {INTENT_ADJECTIVES[userIntent] ?? 'Variado'}
              </span>
            </div>
          </button>

          <div className="flex gap-2">
            <button
              onClick={toggleTheme}
              aria-label={isDark ? 'Activar modo claro' : 'Activar modo oscuro'}
              className={`p-2.5 rounded-xl border transition-all active:scale-90 ${
                isDark
                  ? 'bg-slate-900 border-slate-700 text-yellow-400'
                  : 'bg-slate-100 border-slate-200 text-slate-600'
              }`}
            >
              <Icon name={isDark ? 'sun' : 'moon'} size={18} />
            </button>
            <LevelBadge level={userLevel} onToggle={onLevelToggle} />
          </div>
        </div>

        <SearchBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          searchMode={searchMode}
          setSearchMode={setSearchMode}
        />
      </header>

      <main className="p-5 grid gap-4 max-w-4xl mx-auto pb-24">
        <div className="flex items-center gap-2 opacity-30" aria-hidden="true">
          <div className="h-px bg-current flex-1" />
          <p className="text-[10px] font-black uppercase tracking-widest px-2">
            {recipes.length} resultado{recipes.length !== 1 ? 's' : ''}
          </p>
          <div className="h-px bg-current flex-1" />
        </div>

        {recipes.length === 0 && (
          <p className="text-center opacity-50 font-bold py-16">
            No se encontraron recetas. Prueba otra búsqueda.
          </p>
        )}

        {recipes.map(recipe => (
          <RecipeCard
            key={recipe.id}
            recipe={recipe}
            onClick={() => onRecipeSelect(recipe)}
          />
        ))}
      </main>
    </div>
  );
}
