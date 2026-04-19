// Teclas versionadas: cambiar el sufijo invalida datos corruptos de versiones anteriores.
const KEYS = {
  THEME: 'chef_pro_theme_v8',
  LEVEL: 'chef_pro_level_v8',
};

const VALID_THEMES = ['light', 'dark'];
const VALID_LEVELS = ['beginner', 'intermediate', 'expert'];

export const storage = {
  get(key) {
    try {
      return localStorage.getItem(KEYS[key]);
    } catch {
      return null;
    }
  },

  set(key, value) {
    try {
      localStorage.setItem(KEYS[key], String(value));
    } catch {
      // Modo privado o cuota excedida — fallo silencioso.
    }
  },

  getSafeTheme() {
    const val = this.get('THEME');
    return VALID_THEMES.includes(val) ? val : 'light';
  },

  getSafeLevel() {
    const val = this.get('LEVEL');
    return VALID_LEVELS.includes(val) ? val : null;
  },
};
