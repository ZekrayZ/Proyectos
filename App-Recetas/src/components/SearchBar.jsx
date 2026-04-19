import { useTheme } from '../contexts/ThemeContext.jsx';
import { Icon } from './Icon.jsx';

export function SearchBar({ searchTerm, setSearchTerm, searchMode, setSearchMode }) {
  const { isDark } = useTheme();

  return (
    <div className="flex flex-col gap-4">
      <div className="relative">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" aria-hidden="true">
          <Icon name="search" size={18} />
        </div>
        <input
          type="search"
          placeholder={searchMode === 'name' ? 'Buscar nombre...' : 'Ingredientes: huevo, sal...'}
          aria-label={searchMode === 'name' ? 'Buscar receta por nombre' : 'Buscar recetas por ingredientes'}
          className={`w-full rounded-[1.5rem] py-4 pl-12 pr-4 outline-none font-bold text-sm shadow-inner border ${
            isDark
              ? 'bg-slate-900 border-slate-800 placeholder-slate-700 text-slate-100'
              : 'bg-slate-50 border-slate-200 focus:bg-white focus:ring-2 focus:ring-orange-500'
          }`}
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />
      </div>

      <div
        role="group"
        aria-label="Modo de búsqueda"
        className={`flex p-1 rounded-xl border ${
          isDark ? 'bg-slate-900 border-slate-800 shadow-inner' : 'bg-slate-100 border-slate-200 shadow-sm'
        }`}
      >
        <ModeButton
          active={searchMode === 'name'}
          onClick={() => setSearchMode('name')}
          icon="type"
          label="Nombre"
          isDark={isDark}
        />
        <ModeButton
          active={searchMode === 'ing'}
          onClick={() => setSearchMode('ing')}
          icon="list"
          label="Ingredientes"
          isDark={isDark}
        />
      </div>
    </div>
  );
}

function ModeButton({ active, onClick, icon, label, isDark }) {
  const activeStyle = active
    ? isDark
      ? 'bg-slate-800 text-orange-400 shadow-xl'
      : 'bg-white shadow-md text-orange-600'
    : 'text-slate-500';

  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={`flex-1 flex items-center justify-center gap-2 py-2 text-[10px] font-black uppercase rounded-lg active:scale-95 transition-all ${activeStyle}`}
    >
      <Icon name={icon} size={14} />
      {label}
    </button>
  );
}
