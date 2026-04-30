/**
 * Base de datos de ejercicios por grupo muscular
 * Estructura: { [grupo muscular]: [array de ejercicios] }
 */
export const dbEjercicios = {
  "CALENTAMIENTO": ["Corredoras", "Bicicleta", "Elíptica"],
  "PIERNAS": ["Sentadilla libre", "Sentadilla Isométrica", "Sentadilla Sisi", "Maquina Smith", "Maquina Hack", "Lunges Estático", "Lunges Caminando", "Prensa 45°", "Extensiones", "Femoral Hechado", "Máquina Hip Thrust", "Máquina para de Gluteo", "Máquina Adductores", "Máquina Abductores", "Sentadilla Sumo", "Silla Romana", "Femoral Sentado", "Peso Muerto", "Pantorrillas Parado"],
  "PECTORALES": ["Press Banca Plano", "Press Banca Inclinado", "Planchas", "Paralelas", "Aperturas", "Pec Fly", "Cross Over"],
  "ESPALDA": ["Dominadas", "Jalón Polea Alta (Prono)", "Jalón Polea Alta (Supino)", "Jalón Polea Alta (Neutro)", "Remo Sentado", "Remo T Máquina", "Remo T Barra", "Remo T Inclinado", "Serrocho con Mancuernas", "Pull Over"],
  "HOMBROS": ["Press Militar", "Press Arnold", "Elevaciones Frontales", "Elevaciones Laterales", "Elevaciones Posteriores", "Remo al Cuello", "Encogimiento con Mancuerna"],
  "BICEPS": ["Curl con Barra", "Curl con Mancuerna", "Curl Banca 45°", "Predicador", "Curl Polea Baja", "Curl Concentrado", "Curl Martillo"],
  "TRICEPS": ["Jalón de Polea Triceps", "Jalón de Polea Invertido", "Press Frances", "Copa", "Press Cerrado", "Fondos", "Push-Up", "Patada Triceps"],
  "ANTEBRAZOS": ["Curl Agarre Invertido", "Encogimiento de Manos"]
} as const;

/**
 * Tipo para los nombres de grupos musculares disponibles
 */
export type GrupoMuscular = keyof typeof dbEjercicios;

/**
 * Obtiene los ejercicios disponibles para un grupo muscular
 * @param grupo Nombre del grupo muscular
 * @returns Array de ejercicios disponibles o array vacío si el grupo no existe
 */
export const getEjerciciosPorGrupo = (grupo: string): string[] => {
  if (grupo in dbEjercicios) {
    return dbEjercicios[grupo as GrupoMuscular] as unknown as string[];
  }
  return [];
};

/**
 * Valida si un grupo muscular existe en la base de datos
 * @param grupo Nombre del grupo muscular a validar
 * @returns true si el grupo existe, false en caso contrario
 */
export const esGrupoMuscularValido = (grupo: string): grupo is GrupoMuscular => {
  return grupo in dbEjercicios;
};
