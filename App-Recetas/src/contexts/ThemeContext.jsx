import { createContext, useContext, useState, useEffect } from 'react';
import { storage } from '../utils/storage.js';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  // Inicialización lazy: lee localStorage UNA vez al arrancar, evita el parpadeo de tema.
  const [theme, setTheme] = useState(() => storage.getSafeTheme());

  useEffect(() => {
    storage.set('THEME', theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const toggle = () => setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  const isDark = theme === 'dark';

  return (
    <ThemeContext.Provider value={{ theme, isDark, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme debe usarse dentro de <ThemeProvider>');
  return ctx;
}
