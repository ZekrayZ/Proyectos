import { useState } from 'react';
import { ThemeProvider, useTheme } from './contexts/ThemeContext.jsx';
import { storage } from './utils/storage.js';
import { LEVEL_CYCLE } from './utils/helpers.js';
import { OnboardingView } from './views/OnboardingView.jsx';
import { IntentView } from './views/IntentView.jsx';
import { HomeView } from './views/HomeView.jsx';
import { DetailView } from './views/DetailView.jsx';

// Vistas posibles de la app — funciona como un router manual.
const VIEWS = { ONBOARDING: 'onboarding', INTENT: 'intent', HOME: 'home', DETAIL: 'detail' };

function AppContent() {
  const { isDark } = useTheme();

  const [userLevel,      setUserLevel]      = useState(() => storage.getSafeLevel());
  const [view,           setView]           = useState(() => storage.getSafeLevel() ? VIEWS.INTENT : VIEWS.ONBOARDING);
  const [userIntent,     setUserIntent]     = useState(null);
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const handleLevelSelect = (level) => {
    storage.set('LEVEL', level);
    setUserLevel(level);
    setView(VIEWS.INTENT);
  };

  const handleLevelToggle = () => {
    const next = LEVEL_CYCLE[(LEVEL_CYCLE.indexOf(userLevel) + 1) % LEVEL_CYCLE.length];
    storage.set('LEVEL', next);
    setUserLevel(next);
  };

  const handleIntentSelect = (intent) => {
    setUserIntent(intent);
    setView(VIEWS.HOME);
  };

  const handleRecipeSelect = (recipe) => {
    setSelectedRecipe(recipe);
    setView(VIEWS.DETAIL);
  };

  const containerClass = `min-h-screen transition-all duration-300 ${
    isDark ? 'bg-slate-950 text-slate-100' : 'bg-white text-slate-900'
  }`;

  return (
    <div className={containerClass}>
      {view === VIEWS.ONBOARDING && (
        <OnboardingView onLevelSelect={handleLevelSelect} />
      )}

      {view === VIEWS.INTENT && (
        <IntentView onIntentSelect={handleIntentSelect} />
      )}

      {view === VIEWS.HOME && (
        <HomeView
          userLevel={userLevel}
          userIntent={userIntent}
          onLevelToggle={handleLevelToggle}
          onIntentChange={() => setView(VIEWS.INTENT)}
          onRecipeSelect={handleRecipeSelect}
        />
      )}

      {view === VIEWS.DETAIL && selectedRecipe && (
        <DetailView
          recipe={selectedRecipe}
          userLevel={userLevel}
          onBack={() => setView(VIEWS.HOME)}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
