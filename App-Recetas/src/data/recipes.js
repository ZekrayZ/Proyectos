export const RECIPES_DATABASE = [
  {
    id: 1,
    title: 'Sancocho Dominicano (7 Carnes)',
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&q=80&w=800',
    prepTime: '2h 30min',
    difficulty: 'Alta',
    intent: 'elaborated',
    science:
      'La sal no solo da sabor; ayuda a que las fibras de la carne se relajen y retengan jugos durante la cocción larga.',
    ingredientsDetail: [
      { item: 'Carnes variadas (Res, Cerdo, Pollo)', amount: '3 lbs total' },
      { item: 'Sal y Pimienta',                      amount: 'Al gusto' },
      { item: 'Aceite vegetal',                      amount: '2 cdas' },
      { item: 'Víveres (Yuca, Plátano, Auyama)',     amount: '3 lbs' },
    ],
    ingredients: ['Res', 'Cerdo', 'Pollo', 'Yuca', 'Plátano', 'Sal', 'Pimienta', 'Aceite'],
    steps: {
      beginner: [
        'Sazonar: Antes de encender el fuego, espolvorea sal y pimienta sobre la carne cruda y muévela con las manos para que quede bien cubierta.',
        'Sellar: Pon 2 cucharadas de aceite en el caldero. Cuando esté bien caliente echa la carne y no la muevas por 4 minutos para crear una costra dorada.',
        'Ablandar: Añade agua hasta cubrir la carne por completo. Baja el fuego a medio-bajo (que burbujee suavemente). Tápala y espera 1 hora.',
        'Finalizar: Agrega los víveres. Cuando estén blandos, aplasta un trozo de auyama con un tenedor y devuélvelo al caldo para que espese.',
      ],
      intermediate: [
        'Salpimentar proteínas generosamente. Sellar en 30ml de aceite neutro. Desglasar para recuperar jugos de la costra.',
        'Añadir víveres y rectificar sazón tras la reducción del caldo.',
      ],
      expert: [
        'Curación rápida de proteínas con sal kosher. Sellar en materia grasa controlada a punto de humo. Mantener balance de sodio constante durante la reducción.',
      ],
    },
  },
  {
    id: 2,
    title: 'Arroz Blanco Perfecto',
    image: 'https://images.unsplash.com/photo-1516684732162-798a0062be99?auto=format&fit=crop&q=80&w=800',
    prepTime: '25 min',
    difficulty: 'Baja',
    intent: 'quick',
    science:
      'El aceite recubre el grano de arroz, creando una barrera que impide que el agua lo deshaga, manteniéndolo entero y suelto.',
    ingredientsDetail: [
      { item: 'Arroz grano largo', amount: '2 tazas' },
      { item: 'Agua',              amount: '2 tazas' },
      { item: 'Aceite vegetal',    amount: '2 cdas' },
      { item: 'Sal',               amount: '1 cdta' },
    ],
    ingredients: ['Arroz', 'Agua', 'Aceite', 'Sal'],
    steps: {
      beginner: [
        'Base de aceite: Echa 2 cucharadas de aceite y la cucharadita de sal en el caldero. Calienta a fuego medio por 1 minuto.',
        'Nacarar: Echa las 2 tazas de arroz seco. Muévelo constantemente por 2 minutos hasta que todos los granos brillen.',
        'Hervir: Añade las 2 tazas de agua. Sube el fuego a alto y deja hervir sin tapar hasta ver burbujas grandes.',
        'Secar: Espera a que el agua desaparezca de la superficie y veas pequeños hoyitos en el arroz.',
        'Cocción final: Baja el fuego al mínimo. Tapa la olla muy bien y espera 20 minutos sin destaparla.',
        'Reposar: Apaga el fuego. Con un tenedor mueve el arroz suavemente para que quede suelto.',
      ],
      intermediate: [
        'Nacarar el grano en aceite caliente con sal. Ratio exacto 1:1 de agua.',
        'Reducir fuego tras absorción superficial. Reposo al vapor 20 min y airear con tenedor.',
      ],
      expert: [
        'Nacarado técnico hasta translucidez parcial. Control de osmolaridad en el agua. Gestión del concón mediante control térmico de la grasa final.',
      ],
    },
  },
  {
    id: 3,
    title: 'Tortilla Española',
    image: 'https://images.unsplash.com/photo-1593504049359-74330189a345?auto=format&fit=crop&q=80&w=800',
    prepTime: '35 min',
    difficulty: 'Media',
    intent: 'balanced',
    science:
      'Confitar la papa a baja temperatura rompe el almidón sin dorarlo, logrando una textura cremosa incomparable.',
    ingredientsDetail: [
      { item: 'Huevos',          amount: '6 unidades' },
      { item: 'Papas',           amount: '3 grandes' },
      { item: 'Aceite de Oliva', amount: '2 tazas' },
      { item: 'Sal',             amount: '2 cdtas' },
    ],
    ingredients: ['Huevos', 'Papas', 'Cebolla', 'Aceite', 'Sal'],
    steps: {
      beginner: [
        'Salar: Corta las papas en láminas finas y mézclalas con 1 cucharadita de sal en un bol.',
        'Confitar: En un sartén hondo, cubre las papas con aceite de oliva. Cocina a fuego muy bajo hasta que estén completamente blandas.',
        'Mezclar: Bate los huevos con el resto de la sal. Escurre las papas (guarda el aceite) y mézclalas con el huevo. Reposa 5 min.',
        'Cuajar: En el sartén con solo un poco del aceite guardado, echa la mezcla. Cuando los bordes se despeguen, voltea con un plato.',
      ],
      intermediate: [
        'Confitar papas en AOVE a 80°C hasta textura blanda. Mezclar con huevo batido y salar tras la emulsión.',
        'Cuajar buscando centro jugoso usando la técnica baveuse.',
      ],
      expert: [
        'Control de osmolaridad en el confitado. Hidratación controlada de proteína de huevo. Sellado Maillard rápido en sartén antiadherente.',
      ],
    },
  },
  {
    id: 4,
    title: 'Pasta Aglio e Olio',
    image: 'https://images.unsplash.com/photo-1673321557007-062e0f80875e?auto=format&fit=crop&q=80&w=800',
    prepTime: '15 min',
    difficulty: 'Baja',
    intent: 'quick',
    science:
      'El agua de la pasta debe estar salada como el mar para dar sabor al fideo desde el núcleo mismo.',
    ingredientsDetail: [
      { item: 'Spaghetti',        amount: '200g' },
      { item: 'Aceite de Oliva',  amount: '4 cdas' },
      { item: 'Sal para el agua', amount: '2 cdas' },
      { item: 'Ajo',              amount: '3 dientes' },
    ],
    ingredients: ['Pasta', 'Ajo', 'Aceite', 'Sal'],
    steps: {
      beginner: [
        'Agua: Hierve agua con 2 cucharadas de sal. Cuando hierva fuerte, echa la pasta y muévela para que no se pegue.',
        'Aceite: Pon el aceite (4 cdas) con el ajo picado en un sartén a fuego muy bajo. No dejes que el ajo se dore.',
        'Emulsionar: Saca la pasta del agua y échala al sartén. Añade medio vaso del agua de cocción y mueve rápido 1 minuto hasta obtener una cremita.',
        'Final: Prueba y añade una pizca de sal si el sabor no resalta.',
      ],
      intermediate: [
        'Salinizar agua al 2%. Infusionar aceite con ajo desde frío. Realizar mantecatura con agua rica en almidón.',
      ],
      expert: [
        'Extracción lipofílica de aromas allicin. Control de emulsión mecánica final mediante movimiento pendular para textura aterciopelada.',
      ],
    },
  },
];
