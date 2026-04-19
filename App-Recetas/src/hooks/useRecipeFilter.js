import { useMemo } from 'react';
import { RECIPES_DATABASE } from '../data/recipes.js';
import { DIFFICULTY_WEIGHT } from '../utils/helpers.js';

/**
 * Filtra y ordena recetas según los criterios del usuario.
 * useMemo garantiza que el cálculo solo se repita cuando cambie algún parámetro.
 */
export function useRecipeFilter({ searchTerm, searchMode, userLevel, userIntent }) {
  return useMemo(() => {
    let results = [...RECIPES_DATABASE];
    const term = searchTerm.toLowerCase().trim();

    // Filtro de intención: solo aplica cuando no hay búsqueda activa.
    if (userIntent && !term) {
      results = results.filter(r => r.intent === userIntent);
    }

    if (term) {
      if (searchMode === 'name') {
        results = results.filter(r => r.title.toLowerCase().includes(term));
      } else {
        // Búsqueda por ingredientes: el usuario puede escribir "huevo, sal, ajo".
        const queries = term
          .split(',')
          .map(q => q.trim())
          .filter(Boolean);

        results = results.filter(r =>
          queries.some(q =>
            r.ingredients.some(i => i.toLowerCase().includes(q))
          )
        );
      }
    }

    // Ordenado por dificultad según el nivel del usuario.
    if (userLevel === 'beginner') {
      results.sort((a, b) => DIFFICULTY_WEIGHT[a.difficulty] - DIFFICULTY_WEIGHT[b.difficulty]);
    } else if (userLevel === 'expert') {
      results.sort((a, b) => DIFFICULTY_WEIGHT[b.difficulty] - DIFFICULTY_WEIGHT[a.difficulty]);
    }

    return results;
  }, [searchTerm, searchMode, userLevel, userIntent]);
}
