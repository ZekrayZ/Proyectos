# 🍳 Chef Pro AI — Masterclass Completa para Principiantes

> Todas las explicaciones aquí son sobre el código real de este proyecto.
> Lee esto con los archivos abiertos al lado.

---

## ÍNDICE

1. [Átomos: Variables y useState](#1-átomos-variables-y-usestate)
2. [Modelado de Datos: ¿Por qué esa estructura?](#2-modelado-de-datos)
3. [Renderizado Condicional: El GPS de la app](#3-renderizado-condicional-el-gps)
4. [UI Declarativa: Tailwind vs CSS tradicional](#4-ui-declarativa-tailwind-vs-css)
5. [Algoritmos: El buscador dual explicado](#5-algoritmos-el-buscador-dual)
6. [Roadmap: Qué aprender y qué ignorar](#6-roadmap)
7. [Ejercicios Progresivos](#7-ejercicios)

---

## 1. ÁTOMOS: Variables y useState

### 1.1 Variables normales — "Las cajas del almacén"

Imagina que tienes un almacén. Una variable es como una **caja con una etiqueta**.
La etiqueta es el nombre; adentro va el valor.

```js
// Caja llamada "nombre", adentro el texto "Chef Pro"
const nombre = "Chef Pro";

// Caja llamada "precio", adentro el número 25
let precio = 25;
```

**`const`** = La caja está sellada con cinta. No puedes cambiar qué hay adentro.
**`let`**   = La caja tiene tapa. Puedes abrir y cambiar el contenido.

¿Por qué usar `const` por defecto?
Porque si sellas una caja, nunca la cambiarás por accidente.
Si necesitas cambiarla, usas `let` con intención consciente.

---

### 1.2 useState — "El corazón que late"

Una variable normal tiene un problema grave en React:
si la cambias, la pantalla **no se actualiza**.

```js
// ❌ Esto NO actualiza la pantalla:
let tema = "light";
tema = "dark";  // La pantalla sigue en blanco.
```

`useState` es diferente. Es como un corazón: cada vez que **late** (cambia),
la pantalla entera **recibe sangre nueva** (se vuelve a dibujar).

```js
// ✅ Esto SÍ actualiza la pantalla:
const [tema, setTema] = useState("light");
//     ↑            ↑
//  El valor    La función para cambiarlo
```

**Analogía real:** Piensa en un tablero de avisos en una oficina.
- `tema` = Lo que está escrito en el tablero ahora mismo.
- `setTema("dark")` = Borrar el tablero y escribir algo nuevo.
- React ve el cambio y **redibuja** todo lo que depende de ese tablero.

**En nuestro proyecto** (ver `src/App.jsx`, línea donde está `useState`):

```js
// El nivel del usuario, guardado con memoria
const [userLevel, setUserLevel] = useState(() => storage.getSafeLevel());
//                                           ↑
//                          Función lazy: solo se ejecuta UNA vez al arrancar.
//                          Evita leer localStorage en cada render.
```

La función `() => storage.getSafeLevel()` dentro de `useState` se llama
**inicialización lazy**. Es como decir: "para encontrar el valor inicial,
ejecuta esta función — pero solo una vez, no cada vez que parpadee la pantalla."

---

### 1.3 Los 5 hooks que más usarás (de menor a mayor complejidad)

| Hook | Para qué sirve | Ejemplo en este proyecto |
|------|---------------|--------------------------|
| `useState` | Guardar y cambiar datos | `theme`, `userLevel`, `view` |
| `useEffect` | Hacer algo cuando un valor cambia | Aplicar clase `dark` al DOM |
| `useMemo` | Calcular algo costoso solo cuando cambia una dependencia | Filtrar recetas |
| `useContext` | Compartir datos entre componentes sin pasarlos manualmente | `ThemeContext` |
| `useRef` | Guardar un valor sin redibujar la pantalla | (no usado aquí aún) |

---

## 2. MODELADO DE DATOS

### 2.1 El problema que resuelve una buena estructura

Imagina que tienes 100 recetas. ¿Cómo las organizas?

**Opción A — Variables sueltas (caos):**
```js
const receta1Titulo = "Sancocho";
const receta1Tiempo = "2h 30min";
const receta1Imagen = "...url...";
const receta2Titulo = "Arroz";
// 100 recetas × 8 campos = 800 variables 😱
```

**Opción B — Un Objeto por receta (mejor):**
```js
const receta1 = {
  titulo: "Sancocho",
  tiempo: "2h 30min",
  imagen: "...url..."
};
```

**Opción C — Un Array de objetos (lo que usa este proyecto ✅):**
```js
const RECIPES_DATABASE = [
  { id: 1, title: "Sancocho", prepTime: "2h 30min" },
  { id: 2, title: "Arroz",    prepTime: "25 min"   },
  { id: 3, title: "Tortilla", prepTime: "35 min"   },
];
```

### 2.2 Arrays vs Objetos — ¿Cuándo usar cada uno?

**Usa un Array cuando:** tienes una colección de cosas del mismo tipo
y necesitas **recorrerlas**, **filtrarlas** o **ordenarlas**.

```js
// Array: lista de recetas → puedes filtrar, ordenar, mapear
const recetas = [ {...}, {...}, {...} ];
recetas.filter(r => r.difficulty === 'Baja');  // ✅ Funciona perfecto
```

**Usa un Objeto cuando:** tienes una cosa con múltiples **propiedades distintas**.

```js
// Objeto: una sola receta con sus propiedades
const unaReceta = {
  id:         1,
  title:      "Sancocho",
  prepTime:   "2h 30min",
  difficulty: "Alta",
  steps:      { beginner: [...], expert: [...] }
};
```

### 2.3 ¿Por qué `steps` es un objeto con 3 niveles?

```js
steps: {
  beginner:     ["Paso simple 1", "Paso simple 2"],
  intermediate: ["Paso técnico 1"],
  expert:       ["Paso profesional 1"],
}
```

Esto se llama **polimorfismo de datos**: el mismo dato (los pasos)
cambia de forma según el contexto (el nivel).

Acceder es directo:
```js
const pasos = recipe.steps[userLevel];
// Si userLevel = "beginner"  → recipe.steps["beginner"] → array simple
// Si userLevel = "expert"    → recipe.steps["expert"]   → array técnico
```

Los corchetes `[variable]` se llaman **acceso dinámico a propiedades**.
Es como decir "dame lo que hay en la caja cuyo nombre está dentro de `userLevel`."

---

## 3. RENDERIZADO CONDICIONAL: EL GPS

### 3.1 La pantalla no es fija — es un GPS

En una app con múltiples pantallas, hay un "GPS" que decide qué mostrar.
En este proyecto, ese GPS es la variable `view` en `src/App.jsx`.

```js
const [view, setView] = useState('onboarding');
//              ↑
//    El GPS empieza apuntando a 'onboarding'
```

Cuando el usuario elige su nivel, el GPS cambia de destino:
```js
const handleLevelSelect = (level) => {
  setUserLevel(level);
  setView('intent');  // GPS: "ahora muestra la pantalla de intención"
};
```

### 3.2 Cómo React dibuja solo lo que corresponde

```jsx
{view === 'onboarding' && <OnboardingView />}
{view === 'intent'     && <IntentView />}
{view === 'home'       && <HomeView />}
{view === 'detail'     && <DetailView />}
```

El operador `&&` en JSX funciona así:
- `true && <Componente />` → React dibuja el componente.
- `false && <Componente />` → React dibuja nada (vacío).

**Analogía:** Es como 4 lámparas en una habitación. Solo una está encendida a la vez.
Cuando cambias `view`, apagas una y enciendes otra.

### 3.3 Por qué NO usamos `if/else` tradicional aquí

Podrías escribirlo así (y funciona):
```js
if (view === 'onboarding') return <OnboardingView />;
if (view === 'intent')     return <IntentView />;
```

Pero el operador `&&` es más **declarativo**: describes QUÉ se muestra,
no cómo navegas entre pantallas. Con `if/return` mezclas la lógica de navegación
con la de renderizado, lo que hace el código más difícil de leer.

La constante `VIEWS` en App.jsx evita errores de tipeo:
```js
const VIEWS = { ONBOARDING: 'onboarding', INTENT: 'intent', ... };
// Ahora si escribes VIEWS.INTENTT (typo), JavaScript te avisa de inmediato.
// Si escribes 'intentt' (string), el error pasa silencioso.
```

---

## 4. UI DECLARATIVA: TAILWIND VS CSS

### 4.1 CSS Tradicional — "El libro de reglas separado"

Con CSS clásico, tienes dos archivos y tienes que ir y venir entre ellos:

```html
<!-- HTML -->
<button class="boton-primario">Guardar</button>
```
```css
/* CSS (en otro archivo) */
.boton-primario {
  background-color: #f97316;
  color: white;
  padding: 24px;
  border-radius: 40px;
  font-weight: 900;
}
```

**Problema:** Para entender cómo se ve un botón, tienes que leer 2 archivos.
Con 50 componentes, tienes 50 idas y vueltas.

### 4.2 Tailwind CSS — "Las instrucciones pegadas al elemento"

```jsx
<button className="bg-orange-500 text-white py-6 rounded-[2.5rem] font-black">
  Guardar
</button>
```

Cada clase es una instrucción de una sola propiedad CSS:
- `bg-orange-500` = `background-color: #f97316`
- `text-white`    = `color: #ffffff`
- `py-6`          = `padding-top: 1.5rem; padding-bottom: 1.5rem`
- `font-black`    = `font-weight: 900`

**Ventaja:** Todo lo que necesitas saber sobre el botón está en el botón.

### 4.3 Mobile-First — "Diseña para el teléfono primero"

En Tailwind, las clases sin prefijo aplican a móvil.
Los prefijos `sm:`, `md:`, `lg:` aplican a pantallas más grandes.

```jsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
//                ↑ móvil: 1 columna   ↑ tablet: 2   ↑ desktop: 3
```

En este proyecto:
```jsx
<main className="p-5 grid gap-4 max-w-4xl mx-auto pb-24">
//                                  ↑
//              En pantallas grandes, el contenido no supera 4xl de ancho
//              y queda centrado con mx-auto.
```

### 4.4 Dark Mode — "La clase `dark` como interruptor"

En `tailwind.config.js` está esto:
```js
darkMode: 'class',
```

Significa: "el modo oscuro se activa cuando el elemento `<html>` tiene la clase `dark`."

En `ThemeContext.jsx`:
```js
document.documentElement.classList.toggle('dark', theme === 'dark');
//        ↑ el <html>        ↑ agrega/quita 'dark'
```

Y en los componentes, usas el prefijo `dark:`:
```jsx
className={`bg-white dark:bg-slate-900`}
//          ↑ modo claro  ↑ modo oscuro
```

---

## 5. ALGORITMOS: EL BUSCADOR DUAL

### 5.1 Dónde vive el buscador

Todo el algoritmo está en `src/hooks/useRecipeFilter.js`.
Se llama desde `HomeView.jsx` así:

```js
const recipes = useRecipeFilter({ searchTerm, searchMode, userLevel, userIntent });
```

Le damos 4 valores de entrada → nos devuelve un array filtrado y ordenado.

### 5.2 La optimización: useMemo

```js
return useMemo(() => {
  // Todo el cálculo va aquí
}, [searchTerm, searchMode, userLevel, userIntent]);
//  ↑ Array de dependencias
```

`useMemo` es una "memoria caché". Significa:
"Solo recalcula este resultado si alguna de las dependencias cambia."

Sin `useMemo`: cada vez que la pantalla se redibujes (aunque sea por otra razón),
el algoritmo filtraría 1000 recetas desde cero.

Con `useMemo`: el resultado está en caché. Solo filtra de nuevo si el usuario
cambia el texto de búsqueda, el modo, el nivel, o la intención.

### 5.3 El algoritmo paso a paso

**Paso 1: Copia del array original**
```js
let results = [...RECIPES_DATABASE];
//             ↑ El spread operator crea una COPIA
//               Nunca mutamos el array original
```

¿Por qué copiar? Porque si ordenas o filtras el array original,
lo cambias para siempre en memoria. Eso crea bugs muy difíciles de encontrar.

**Paso 2: Filtro por intención**
```js
if (userIntent && !term) {
  results = results.filter(r => r.intent === userIntent);
}
```

Traducción: "Si el usuario eligió una intención Y no está buscando texto,
guarda solo las recetas cuya intención coincide."

El método `.filter()` devuelve un nuevo array con solo los elementos
que pasan la prueba `r.intent === userIntent`.

**Paso 3a: Búsqueda por nombre**
```js
if (searchMode === 'name') {
  results = results.filter(r => r.title.toLowerCase().includes(term));
}
```

- `.toLowerCase()` = convierte a minúsculas para comparar sin importar mayúsculas.
- `.includes(term)` = "¿El título contiene el texto buscado?"

Si `term = "arros"` y `title = "Arroz Blanco"`:
- `"Arroz Blanco".toLowerCase()` → `"arroz blanco"`
- `"arroz blanco".includes("arros")` → `false` (el usuario se equivocó)

**Paso 3b: Búsqueda por ingredientes**
```js
const queries = term.split(',').map(q => q.trim()).filter(Boolean);

results = results.filter(r =>
  queries.some(q =>
    r.ingredients.some(i => i.toLowerCase().includes(q))
  )
);
```

Esto es más complejo. Analicémoslo en capas:

```
Usuario escribe: "huevo, sal, ajo"
                         ↓
term.split(',')   →  ["huevo", " sal", " ajo"]
.map(q => q.trim()) → ["huevo", "sal", "ajo"]
.filter(Boolean)    → ["huevo", "sal", "ajo"] (quita strings vacíos)
```

Luego para cada receta:
```
queries.some(...)  = "¿Al menos UNA de las consultas da positivo?"
  r.ingredients.some(...) = "¿Al menos UN ingrediente de la receta coincide?"
```

En español: "Dame las recetas que tienen AL MENOS UNO de los ingredientes buscados."

**Paso 4: Ordenado por nivel**
```js
if (userLevel === 'beginner') {
  results.sort((a, b) => DIFFICULTY_WEIGHT[a.difficulty] - DIFFICULTY_WEIGHT[b.difficulty]);
}
```

`DIFFICULTY_WEIGHT` es: `{ Baja: 1, Media: 2, Alta: 3 }`

El método `.sort()` compara dos elementos. Si el resultado es negativo,
`a` va antes que `b`. Si es positivo, `b` va antes que `a`.

Para principiante: `Baja(1) - Alta(3) = -2` (negativo) → Baja va primero ✅
Para experto: `Alta(3) - Baja(1) = 2` (positivo) → Alta va primero ✅

---

## 6. ROADMAP

### ✅ MUST-KNOW ahora mismo (en este orden)

| # | Tema | Por qué | Dónde practicarlo |
|---|------|---------|-------------------|
| 1 | Variables, `const`, `let` | Base de todo | `helpers.js`, `storage.js` |
| 2 | Funciones (arrow functions) | Las usas en cada línea | `useRecipeFilter.js` |
| 3 | Arrays: `.filter()`, `.map()`, `.sort()` | Core del buscador | `useRecipeFilter.js` |
| 4 | Objetos y acceso a propiedades | Toda la base de datos | `recipes.js` |
| 5 | `useState` | La app no existe sin esto | `App.jsx` |
| 6 | Props (pasar datos entre componentes) | Cómo se comunican los archivos | `RecipeCard.jsx` |
| 7 | Renderizado condicional (`&&`, ternario) | Múltiples pantallas | `App.jsx` |
| 8 | `.map()` para renderizar listas | Mostrar las recetas | `HomeView.jsx` |

### ⏸ IGNORE por ahora (volverá en su momento)

| Tema | Cuándo aprenderlo |
|------|-------------------|
| TypeScript | Cuando tu proyecto crezca y los bugs de tipos duelan |
| React Router DOM | Cuando tengas más de 10 pantallas |
| Redux / Zustand | Cuando el state de App.jsx se vuelva inmanejable |
| Testing (Jest, Vitest) | Cuando empieces a romper cosas en producción |
| Next.js / SSR | Cuando necesites SEO o un backend |
| useReducer | Cuando tengas 10+ estados relacionados |
| Optimistic updates | Cuando tengas una API real |

### 📈 Progresión recomendada

```
Semana 1-2:  Refuerza JS puro (arrays, objetos, funciones)
Semana 3-4:  useState + props + .map() en React
Semana 5-6:  useEffect + useContext (agrega un feature real)
Semana 7-8:  Conecta una API real (reemplaza RECIPES_DATABASE)
Mes 3:       Aprende React Router DOM
Mes 4:       Aprende TypeScript
```

---

## 7. EJERCICIOS

### 🟢 Ejercicio 1 (Principiante) — Añadir una receta nueva

**Objetivo:** Practicar la estructura de objetos y el array de datos.

**Tarea:** Abre `src/data/recipes.js` y añade una 5ª receta con esta plantilla:

```js
{
  id: 5,
  title: 'TU RECETA AQUÍ',
  image: 'https://images.unsplash.com/...', // Busca una imagen en unsplash.com
  prepTime: '?? min',
  difficulty: 'Baja',   // 'Baja', 'Media', o 'Alta'
  intent: 'quick',      // 'quick', 'elaborated', o 'balanced'
  science: 'Un dato científico curioso sobre esta receta.',
  ingredientsDetail: [
    { item: 'Ingrediente 1', amount: 'Cantidad' },
  ],
  ingredients: ['Ingrediente1', 'Ingrediente2'],
  steps: {
    beginner:     ['Paso simple...'],
    intermediate: ['Paso técnico...'],
    expert:       ['Paso profesional...'],
  },
},
```

**Verificación:** Inicia la app con `npm run dev`. La receta debe aparecer en la lista.

---

### 🟡 Ejercicio 2 (Intermedio) — Nuevo filtro: por tiempo

**Objetivo:** Practicar `useState`, `useMemo`, y `.filter()`.

**Tarea:** Añade un filtro "Solo recetas de menos de 30 minutos."

1. En `HomeView.jsx`, añade un nuevo estado:
   ```js
   const [soloRapidas, setSoloRapidas] = useState(false);
   ```

2. Añade un toggle button en el JSX:
   ```jsx
   <button onClick={() => setSoloRapidas(prev => !prev)}>
     {soloRapidas ? '⚡ Mostrando rápidas' : 'Ver solo rápidas'}
   </button>
   ```

3. Pasa `soloRapidas` al hook `useRecipeFilter`.

4. En `useRecipeFilter.js`, añade la lógica:
   ```js
   if (soloRapidas) {
     results = results.filter(r => r.intent === 'quick');
   }
   ```

5. Añade `soloRapidas` al array de dependencias de `useMemo`.

**Verificación:** El botón debe filtrar la lista en tiempo real.

---

### 🔴 Ejercicio 3 (Avanzado) — Pantalla de Favoritos

**Objetivo:** Practicar `useState` con arrays, `useEffect`, y `localStorage`.

**Tarea:** Añade un sistema de favoritos que persista al recargar la página.

1. En `App.jsx`, añade estado de favoritos:
   ```js
   const [favorites, setFavorites] = useState(() => {
     try {
       return JSON.parse(localStorage.getItem('chef_favorites') ?? '[]');
     } catch {
       return [];
     }
   });
   ```

2. Añade un `useEffect` que guarde los favoritos cuando cambien:
   ```js
   useEffect(() => {
     localStorage.setItem('chef_favorites', JSON.stringify(favorites));
   }, [favorites]);
   ```

3. Crea la función `toggleFavorite`:
   ```js
   const toggleFavorite = (recipeId) => {
     setFavorites(prev =>
       prev.includes(recipeId)
         ? prev.filter(id => id !== recipeId)  // Quitar
         : [...prev, recipeId]                 // Añadir
     );
   };
   ```

4. En `RecipeCard.jsx`, añade un botón de corazón que llame a `toggleFavorite`.

5. Crea una nueva vista `FavoritesView.jsx` que muestre solo las recetas favoritas,
   filtrando `RECIPES_DATABASE` por los IDs en `favorites`.

**Verificación:** Marca favoritos, recarga la página. Deben seguir marcados.

---

> **Tip final:** No memorices sintaxis. Entiende los conceptos. La sintaxis la buscas;
> los conceptos los razonas. Un programador senior busca en Google todos los días.

---

*Proyecto: Chef Pro AI — Arquitectura Vite + React 18 + Tailwind CSS 3*

Estructura final del proyecto

App-Recetas/
├── index.html              ← Punto de entrada limpio (sin CDNs)
├── package.json            ← Dependencias (React 18, Vite, Tailwind)
├── vite.config.js          ← Configuración del bundler
├── tailwind.config.js      ← darkMode: 'class' + fuente Inter
├── postcss.config.js       ← Procesador CSS
├── MASTERCLASS.md          ← Tu guía completa en español ⬅️ LEE ESTO
└── src/
    ├── main.jsx            ← Arranque de React
    ├── App.jsx             ← Router manual con VIEWS constant
    ├── contexts/
    │   └── ThemeContext.jsx ← Tema global compartido con useContext
    ├── data/
    │   └── recipes.js      ← Base de datos (UTF-8 corregido)
    ├── hooks/
    │   └── useRecipeFilter.js ← Algoritmo de búsqueda con useMemo
    ├── utils/
    │   ├── storage.js      ← localStorage sanitizado con validación
    │   └── helpers.js      ← Constantes y funciones puras
    ├── components/
    │   ├── Icon.jsx        ← SVG icons (accesibles con aria-hidden)
    │   ├── RecipeCard.jsx  ← Tarjeta navegable con teclado
    │   ├── SearchBar.jsx   ← Barra dual con aria-labels
    │   └── LevelBadge.jsx  ← Botón de nivel accesible
    └── views/
        ├── OnboardingView.jsx
        ├── IntentView.jsx
        ├── HomeView.jsx
        └── DetailView.jsx
Para arrancar la app

cd "c:/Users/power/Desktop/Todo/Programación/Proyectos/App-Recetas"
npm install
npm run dev