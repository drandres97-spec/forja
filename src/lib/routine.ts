export type MuscleGroup =
  | "pecho"
  | "espalda"
  | "hombro"
  | "biceps"
  | "triceps"
  | "cuadriceps"
  | "femoral"
  | "gluteo"
  | "gemelo"
  | "abdomen"
  | "antebrazo"
  | "trapecio";

export type ExerciseTag =
  | "Parcial en estiramiento"
  | "Mente-músculo"
  | "Tempo control"
  | "Estética";

export type DayId = "empuje" | "pierna_a" | "tiron" | "pierna_b" | "extra";

export interface AltExercise {
  id: string;
  name: string;
  muscleGroup: MuscleGroup;
}

export interface RoutineExercise {
  id: string;
  name: string;
  sets: string;
  target: string;
  tip: string;
  tags: ExerciseTag[];
  muscleGroup: MuscleGroup;
  alternatives: AltExercise[];
}

export interface RoutineDay {
  id: DayId;
  order: number;
  title: string;
  subtitle: string;
  exercises: RoutineExercise[];
}

function slug(name: string): string {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

const altCache = new Map<string, AltExercise>();

function alt(name: string, muscleGroup: MuscleGroup): AltExercise {
  const id = `alt-${slug(name)}`;
  const existing = altCache.get(id);
  if (existing) return existing;
  const created = { id, name, muscleGroup };
  altCache.set(id, created);
  return created;
}

function ex(
  day: DayId,
  name: string,
  fields: Omit<RoutineExercise, "id" | "name" | "alternatives"> & {
    alternatives: AltExercise[];
  }
): RoutineExercise {
  return { id: `${day}-${slug(name)}`, name, ...fields };
}

export const ROUTINE: RoutineDay[] = [
  {
    id: "empuje",
    order: 1,
    title: "Día 1 · Empuje",
    subtitle: "Pecho · Hombro · Tríceps",
    exercises: [
      ex("empuje", "Press inclinado con mancuernas", {
        sets: "4×8-10",
        target: "Pecho superior",
        tip: "Baja controlado hasta sentir el estiramiento en el pecho, no rebotes.",
        tags: ["Parcial en estiramiento", "Mente-músculo"],
        muscleGroup: "pecho",
        alternatives: [
          alt("Press banca con mancuernas o máquina Smith", "pecho"),
          alt("Press cerrado", "triceps"),
          alt("Aperturas en pec deck", "pecho"),
          alt("Press inclinado en máquina Smith", "pecho"),
        ],
      }),
      ex("empuje", "Press plano con barra", {
        sets: "4×8-10",
        target: "Pecho medio",
        tip: "Escápulas retraídas y fijas, controla la bajada hasta rozar el pecho.",
        tags: ["Tempo control", "Estética"],
        muscleGroup: "pecho",
        alternatives: [
          alt("Press banca con mancuernas o máquina Smith", "pecho"),
          alt("Aperturas en pec deck", "pecho"),
          alt("Press cerrado", "triceps"),
          alt("Fondos en paralelas", "pecho"),
        ],
      }),
      ex("empuje", "Cruces en polea de alta a baja", {
        sets: "3×12-15",
        target: "Pecho / definición",
        tip: "Junta las manos al frente y aprieta 1s, siente el estiramiento arriba.",
        tags: ["Parcial en estiramiento", "Mente-músculo"],
        muscleGroup: "pecho",
        alternatives: [
          alt("Aperturas en pec deck", "pecho"),
          alt("Cruces en polea baja a alta", "pecho"),
          alt("Aperturas con mancuernas en banco plano", "pecho"),
          alt("Press cerrado", "triceps"),
        ],
      }),
      ex("empuje", "Press militar sentado con mancuernas", {
        sets: "4×8-10",
        target: "Deltoide frontal",
        tip: "No bloquees el codo arriba, mantén tensión constante en el hombro.",
        tags: ["Tempo control"],
        muscleGroup: "hombro",
        alternatives: [
          alt("Press militar de pie con barra", "hombro"),
          alt("Press Arnold", "hombro"),
          alt("Press militar en máquina", "hombro"),
          alt("Elevación lateral en polea", "hombro"),
        ],
      }),
      ex("empuje", "Elevaciones laterales", {
        sets: "4×12-15",
        target: "Deltoide lateral · última serie dropset",
        tip: "Codos ligeramente flexionados, sube hasta la altura del hombro sin impulso.",
        tags: ["Mente-músculo", "Estética"],
        muscleGroup: "hombro",
        alternatives: [
          alt("Elevación lateral en polea", "hombro"),
          alt("Elevación lateral en máquina", "hombro"),
          alt("Elevación lateral con mancuerna a una mano", "hombro"),
          alt("Press militar de pie con barra", "hombro"),
        ],
      }),
      ex("empuje", "Fondos en paralelas", {
        sets: "3×8-10",
        target: "Tríceps / pecho bajo",
        tip: "Inclina el torso adelante para más pecho, o recto para más tríceps.",
        tags: ["Tempo control", "Estética"],
        muscleGroup: "triceps",
        alternatives: [
          alt("Press cerrado", "triceps"),
          alt("Fondos en máquina asistida", "triceps"),
          alt("Press banca con mancuernas o máquina Smith", "pecho"),
          alt("Flexiones con lastre", "pecho"),
        ],
      }),
      ex("empuje", "Extensión de tríceps en polea con cuerda", {
        sets: "3×12-15",
        target: "Tríceps",
        tip: "Abre la cuerda al final y aprieta fuerte 1s en la contracción máxima.",
        tags: ["Mente-músculo"],
        muscleGroup: "triceps",
        alternatives: [
          alt("Extensión de tríceps con mancuerna sobre la cabeza", "triceps"),
          alt("Extensión de tríceps en polea con barra recta", "triceps"),
          alt("Press cerrado", "triceps"),
          alt("Patada de tríceps en polea", "triceps"),
        ],
      }),
      ex("empuje", "Press francés / skull crusher", {
        sets: "3×10-12",
        target: "Tríceps cabeza larga",
        tip: "Baja la barra detrás de la cabeza para maximizar el estiramiento.",
        tags: ["Parcial en estiramiento"],
        muscleGroup: "triceps",
        alternatives: [
          alt("Extensión de tríceps con mancuerna sobre la cabeza", "triceps"),
          alt("Press cerrado", "triceps"),
          alt("Extensión de tríceps en polea con cuerda", "triceps"),
          alt("Press francés con mancuerna a una mano", "triceps"),
        ],
      }),
    ],
  },
  {
    id: "pierna_a",
    order: 2,
    title: "Día 2 · Pierna A",
    subtitle: "Cuádriceps · Gemelo · Abdomen",
    exercises: [
      ex("pierna_a", "Sentadilla libre o Hack", {
        sets: "4×8-10",
        target: "Cuádriceps",
        tip: "Baja hasta paralelo o más, rodillas alineadas con la punta del pie.",
        tags: ["Tempo control"],
        muscleGroup: "cuadriceps",
        alternatives: [
          alt("Sentadilla frontal", "cuadriceps"),
          alt("Sissy squat", "cuadriceps"),
          alt("Hack squat en máquina", "cuadriceps"),
          alt("Prensa 45°", "cuadriceps"),
        ],
      }),
      ex("pierna_a", "Prensa 45°", {
        sets: "4×12-15",
        target: "Cuádriceps",
        tip: "Pies bajos y juntos para más cuádriceps, no bloquees rodillas arriba.",
        tags: ["Estética"],
        muscleGroup: "cuadriceps",
        alternatives: [
          alt("Sentadilla frontal", "cuadriceps"),
          alt("Hack squat en máquina", "cuadriceps"),
          alt("Sissy squat", "cuadriceps"),
          alt("Elevación de talones en la prensa", "gemelo"),
        ],
      }),
      ex("pierna_a", "Extensión de cuádriceps", {
        sets: "4×15 (pausa 1s arriba)",
        target: "Cuádriceps",
        tip: "Aprieta y pausa 1 segundo en la contracción máxima antes de bajar.",
        tags: ["Mente-músculo", "Tempo control"],
        muscleGroup: "cuadriceps",
        alternatives: [
          alt("Sissy squat", "cuadriceps"),
          alt("Zancadas caminando", "cuadriceps"),
          alt("Sentadilla frontal", "cuadriceps"),
          alt("Prensa 45°", "cuadriceps"),
        ],
      }),
      ex("pierna_a", "Zancadas o Búlgara / split squat", {
        sets: "3×10-12 por pierna",
        target: "Cuádriceps / glúteo",
        tip: "Torso erguido, baja recto para enfatizar cuádriceps.",
        tags: ["Estética"],
        muscleGroup: "cuadriceps",
        alternatives: [
          alt("Zancadas caminando", "cuadriceps"),
          alt("Sentadilla frontal", "cuadriceps"),
          alt("Prensa a una pierna", "cuadriceps"),
          alt("Step up con mancuernas", "cuadriceps"),
        ],
      }),
      ex("pierna_a", "Curl femoral tumbado", {
        sets: "3×12-15",
        target: "Femoral",
        tip: "Flexiona la cadera ligeramente hacia abajo para aislar el femoral.",
        tags: ["Parcial en estiramiento", "Mente-músculo"],
        muscleGroup: "femoral",
        alternatives: [
          alt("Curl femoral de pie unilateral", "femoral"),
          alt("Curl femoral sentado", "femoral"),
          alt("Peso muerto rumano con mancuernas", "femoral"),
          alt("Curl femoral nórdico o con banda", "femoral"),
        ],
      }),
      ex("pierna_a", "Gemelo de pie", {
        sets: "4×15-20",
        target: "Gemelo",
        tip: "Sube a máxima contracción y baja hasta sentir el estiramiento completo.",
        tags: ["Parcial en estiramiento", "Mente-músculo"],
        muscleGroup: "gemelo",
        alternatives: [
          alt("Elevación de talones en la prensa", "gemelo"),
          alt("Gemelo sentado", "gemelo"),
          alt("Gemelo en máquina Smith", "gemelo"),
          alt("Salto a la cuerda", "gemelo"),
        ],
      }),
      ex("pierna_a", "Elevación de piernas colgado", {
        sets: "4×12-15",
        target: "Abdomen bajo",
        tip: "Sube con control usando el abdomen, evita el balanceo.",
        tags: ["Mente-músculo", "Tempo control"],
        muscleGroup: "abdomen",
        alternatives: [
          alt("Plancha con elevación de piernas", "abdomen"),
          alt("Rodillas al pecho en paralelas", "abdomen"),
          alt("Elevación de piernas en banco declinado", "abdomen"),
          alt("Rueda abdominal", "abdomen"),
        ],
      }),
      ex("pierna_a", "Crunch en polea arrodillado", {
        sets: "4×15",
        target: "Abdomen",
        tip: "Flexiona la columna, no solo la cadera; aprieta el abdomen al final.",
        tags: ["Mente-músculo"],
        muscleGroup: "abdomen",
        alternatives: [
          alt("Plancha con elevación de piernas", "abdomen"),
          alt("Crunch en máquina", "abdomen"),
          alt("Crunch abdominal en el suelo", "abdomen"),
          alt("Rueda abdominal", "abdomen"),
        ],
      }),
    ],
  },
  {
    id: "tiron",
    order: 3,
    title: "Día 3 · Tirón",
    subtitle: "Espalda · Trapecio · Bíceps · Antebrazo",
    exercises: [
      ex("tiron", "Dominadas o jalón al pecho", {
        sets: "4×8-10",
        target: "Dorsal",
        tip: "Lleva el pecho hacia la barra, piensa en llevar los codos hacia abajo.",
        tags: ["Mente-músculo", "Estética"],
        muscleGroup: "espalda",
        alternatives: [
          alt("Jalón agarre neutro o supino", "espalda"),
          alt("Remo sentado en polea", "espalda"),
          alt("Jalón tras nuca (opcional)", "espalda"),
          alt("Jalón en máquina asistida", "espalda"),
        ],
      }),
      ex("tiron", "Remo con barra tipo Pendlay", {
        sets: "4×8-10",
        target: "Espalda / grosor",
        tip: "Barra desde el suelo en cada rep, torso a 45°, tira hacia el ombligo.",
        tags: ["Tempo control", "Estética"],
        muscleGroup: "espalda",
        alternatives: [
          alt("Remo sentado en polea", "espalda"),
          alt("Remo en polea baja agarre ancho", "espalda"),
          alt("Remo en máquina Hammer", "espalda"),
          alt("Remo con mancuerna a dos manos", "espalda"),
        ],
      }),
      ex("tiron", "Remo con mancuerna unilateral", {
        sets: "3×10-12 por brazo",
        target: "Espalda",
        tip: "Tira con el codo pegado al cuerpo, aprieta el omóplato arriba.",
        tags: ["Mente-músculo"],
        muscleGroup: "espalda",
        alternatives: [
          alt("Remo en polea baja agarre ancho", "espalda"),
          alt("Remo sentado en polea", "espalda"),
          alt("Remo en máquina Hammer a un brazo", "espalda"),
          alt("Remo con barra en punto muerto", "espalda"),
        ],
      }),
      ex("tiron", "Pullover en polea alta", {
        sets: "3×12-15",
        target: "Dorsal",
        tip: "Brazos casi extendidos, siente el estiramiento del dorsal arriba.",
        tags: ["Parcial en estiramiento", "Mente-músculo"],
        muscleGroup: "espalda",
        alternatives: [
          alt("Pull-over con mancuerna en banco", "espalda"),
          alt("Jalón con brazos extendidos en polea", "espalda"),
          alt("Face pull", "hombro"),
          alt("Remo sentado en polea", "espalda"),
        ],
      }),
      ex("tiron", "Face pull", {
        sets: "3×15-20",
        target: "Deltoide posterior",
        tip: "Tira hacia la cara con codos altos, rota los hombros hacia atrás.",
        tags: ["Mente-músculo", "Estética"],
        muscleGroup: "hombro",
        alternatives: [
          alt("Elevación posterior en pec deck (invertido)", "hombro"),
          alt("Remo con cuerda a la cara", "hombro"),
          alt("Jalón agarre neutro o supino", "espalda"),
          alt("Pull-over con mancuerna en banco", "espalda"),
        ],
      }),
      ex("tiron", "Curl con barra Z", {
        sets: "4×8-10",
        target: "Bíceps",
        tip: "Codos fijos al torso, sube sin balancear la espalda.",
        tags: ["Tempo control"],
        muscleGroup: "biceps",
        alternatives: [
          alt("Curl concentrado", "biceps"),
          alt("Curl con barra recta", "biceps"),
          alt("Curl en polea baja", "biceps"),
          alt("Curl inverso con barra", "antebrazo"),
        ],
      }),
      ex("tiron", "Curl martillo", {
        sets: "3×10-12",
        target: "Braquial / antebrazo",
        tip: "Agarre neutro fijo, evita rotar la muñeca durante el movimiento.",
        tags: ["Mente-músculo"],
        muscleGroup: "antebrazo",
        alternatives: [
          alt("Curl concentrado", "biceps"),
          alt("Curl inverso con barra", "antebrazo"),
          alt("Curl martillo en polea con cuerda", "antebrazo"),
          alt("Curl en banco inclinado", "biceps"),
        ],
      }),
      ex("tiron", "Curl de muñeca con barra", {
        sets: "3×15-20",
        target: "Antebrazo",
        tip: "Rango completo, deja caer la barra hasta los dedos antes de subir.",
        tags: ["Parcial en estiramiento", "Mente-músculo"],
        muscleGroup: "antebrazo",
        alternatives: [
          alt("Curl inverso con barra", "antebrazo"),
          alt("Curl de muñeca con mancuernas", "antebrazo"),
          alt("Curl de muñeca en máquina", "antebrazo"),
          alt("Rodillo de muñeca", "antebrazo"),
        ],
      }),
    ],
  },
  {
    id: "pierna_b",
    order: 4,
    title: "Día 4 · Pierna B",
    subtitle: "Femoral · Glúteo · Gemelo · Abdomen",
    exercises: [
      ex("pierna_b", "Peso muerto rumano", {
        sets: "4×8-10",
        target: "Femoral",
        tip: "Cadera atrás, espalda neutra, siente el estiramiento en el femoral.",
        tags: ["Parcial en estiramiento", "Tempo control"],
        muscleGroup: "femoral",
        alternatives: [
          alt("Buenos días (good mornings)", "femoral"),
          alt("Peso muerto sumo", "femoral"),
          alt("Hiperextensiones", "femoral"),
          alt("Peso muerto rumano con mancuernas", "femoral"),
        ],
      }),
      ex("pierna_b", "Hip thrust", {
        sets: "4×10-12",
        target: "Glúteo",
        tip: "Pausa y aprieta el glúteo con fuerza 1s en la posición alta.",
        tags: ["Mente-músculo", "Tempo control", "Estética"],
        muscleGroup: "gluteo",
        alternatives: [
          alt("Patada de glúteo en polea", "gluteo"),
          alt("Puente de glúteo con barra", "gluteo"),
          alt("Hiperextensiones", "femoral"),
          alt("Elevación de cadera en máquina", "gluteo"),
        ],
      }),
      ex("pierna_b", "Curl femoral sentado", {
        sets: "4×12-15",
        target: "Femoral",
        tip: "Punta de pie flexionada hacia ti para mayor activación del femoral.",
        tags: ["Mente-músculo"],
        muscleGroup: "femoral",
        alternatives: [
          alt("Curl femoral nórdico o con banda", "femoral"),
          alt("Curl femoral tumbado", "femoral"),
          alt("Curl femoral de pie unilateral", "femoral"),
          alt("Peso muerto rumano con mancuernas", "femoral"),
        ],
      }),
      ex("pierna_b", "Prensa a pies altos o Búlgara", {
        sets: "3×12",
        target: "Glúteo / femoral",
        tip: "Pies altos en la prensa para trasladar el énfasis a glúteo y femoral.",
        tags: ["Estética"],
        muscleGroup: "gluteo",
        alternatives: [
          alt("Zancadas caminando", "cuadriceps"),
          alt("Peso muerto sumo", "femoral"),
          alt("Sentadilla búlgara con mancuernas", "gluteo"),
          alt("Prensa 45°", "cuadriceps"),
        ],
      }),
      ex("pierna_b", "Extensión de cuádriceps", {
        sets: "3×15",
        target: "Cuádriceps",
        tip: "Pausa arriba y controla la bajada, sin dejar caer la carga.",
        tags: ["Mente-músculo"],
        muscleGroup: "cuadriceps",
        alternatives: [
          alt("Sissy squat", "cuadriceps"),
          alt("Sentadilla frontal", "cuadriceps"),
          alt("Zancadas caminando", "cuadriceps"),
          alt("Prensa a pies bajos", "cuadriceps"),
        ],
      }),
      ex("pierna_b", "Gemelo sentado", {
        sets: "4×15-20",
        target: "Sóleo",
        tip: "Rango completo con rodilla flexionada para aislar el sóleo.",
        tags: ["Parcial en estiramiento", "Mente-músculo"],
        muscleGroup: "gemelo",
        alternatives: [
          alt("Elevación de talones de pie", "gemelo"),
          alt("Gemelo en prensa", "gemelo"),
          alt("Gemelo en máquina Smith", "gemelo"),
          alt("Salto a la cuerda", "gemelo"),
        ],
      }),
      ex("pierna_b", "Rueda abdominal / ab wheel", {
        sets: "4×10-12",
        target: "Core",
        tip: "Extiende hasta donde controles sin arquear la zona lumbar.",
        tags: ["Tempo control", "Estética"],
        muscleGroup: "abdomen",
        alternatives: [
          alt("Plancha con elevación de piernas", "abdomen"),
          alt("Elevación de piernas colgado", "abdomen"),
          alt("Crunch en polea", "abdomen"),
          alt("Dead bug con peso", "abdomen"),
        ],
      }),
      ex("pierna_b", "Plancha + circuito de oblicuos", {
        sets: "3×45s",
        target: "Core",
        tip: "Cadera neutra, aprieta glúteo y abdomen para no arquear la espalda.",
        tags: ["Tempo control", "Estética"],
        muscleGroup: "abdomen",
        alternatives: [
          alt("Plancha con elevación de piernas", "abdomen"),
          alt("Crunch bicicleta", "abdomen"),
          alt("Plancha lateral con rotación", "abdomen"),
          alt("Russian twist con disco", "abdomen"),
        ],
      }),
    ],
  },
  {
    id: "extra",
    order: 5,
    title: "Día 5 · Extra",
    subtitle: "Brazo · Hombro · Antebrazo (opcional, día de bombeo)",
    exercises: [
      ex("extra", "Elevaciones laterales myo-reps", {
        sets: "4×15-20",
        target: "Deltoide lateral",
        tip: "Serie hasta el fallo técnico, luego mini-descansos de 10-15s y continúa.",
        tags: ["Mente-músculo", "Estética"],
        muscleGroup: "hombro",
        alternatives: [
          alt("Elevación frontal con mancuernas", "hombro"),
          alt("Elevación lateral en polea", "hombro"),
          alt("Elevación lateral en máquina", "hombro"),
          alt("Face pull", "hombro"),
        ],
      }),
      ex("extra", "Press Arnold", {
        sets: "3×10-12",
        target: "Hombro completo",
        tip: "Rota las muñecas al subir, controla la rotación inversa al bajar.",
        tags: ["Tempo control"],
        muscleGroup: "hombro",
        alternatives: [
          alt("Press militar sentado con mancuernas", "hombro"),
          alt("Press militar de pie con barra", "hombro"),
          alt("Press militar en máquina", "hombro"),
          alt("Elevación frontal con mancuernas", "hombro"),
        ],
      }),
      ex("extra", "Curl predicador", {
        sets: "4×10-12",
        target: "Bíceps",
        tip: "Extiende casi por completo abajo, sin despegar el brazo del banco.",
        tags: ["Parcial en estiramiento", "Mente-músculo"],
        muscleGroup: "biceps",
        alternatives: [
          alt("Curl araña", "biceps"),
          alt("Curl 21s", "biceps"),
          alt("Curl concentrado", "biceps"),
          alt("Curl con barra Z", "biceps"),
        ],
      }),
      ex("extra", "Press francés / skull crusher", {
        sets: "4×10-12",
        target: "Tríceps",
        tip: "Codos apuntando al techo y fijos durante todo el recorrido.",
        tags: ["Parcial en estiramiento"],
        muscleGroup: "triceps",
        alternatives: [
          alt("Press francés a una mano", "triceps"),
          alt("Extensión de tríceps con mancuerna sobre la cabeza", "triceps"),
          alt("Press cerrado", "triceps"),
          alt("Extensión de tríceps en polea con cuerda", "triceps"),
        ],
      }),
      ex("extra", "Curl martillo cruzado", {
        sets: "3×12",
        target: "Braquial / antebrazo",
        tip: "Cruza el brazo levemente hacia el hombro opuesto en la contracción.",
        tags: ["Mente-músculo"],
        muscleGroup: "antebrazo",
        alternatives: [
          alt("Curl 21s", "biceps"),
          alt("Curl araña", "biceps"),
          alt("Curl martillo alterno", "antebrazo"),
          alt("Curl inverso con barra", "antebrazo"),
        ],
      }),
      ex("extra", "Extensión de tríceps unilateral en polea", {
        sets: "3×12-15",
        target: "Tríceps",
        tip: "Codo fijo pegado al cuerpo, aprieta al final del recorrido.",
        tags: ["Mente-músculo"],
        muscleGroup: "triceps",
        alternatives: [
          alt("Press francés a una mano", "triceps"),
          alt("Patada de tríceps en polea", "triceps"),
          alt("Extensión de tríceps con mancuerna sobre la cabeza", "triceps"),
          alt("Press cerrado", "triceps"),
        ],
      }),
      ex("extra", "Curl de muñeca inverso + rodillo", {
        sets: "3×15-20",
        target: "Antebrazo",
        tip: "Movimiento lento y controlado, sin usar impulso del brazo.",
        tags: ["Parcial en estiramiento"],
        muscleGroup: "antebrazo",
        alternatives: [
          alt("Curl de muñeca con barra", "antebrazo"),
          alt("Curl de muñeca con mancuernas", "antebrazo"),
          alt("Rodillo de muñeca", "antebrazo"),
          alt("Curl inverso con barra", "antebrazo"),
        ],
      }),
      ex("extra", "Abdomen opcional: crunch bici + plancha lateral", {
        sets: "3 vueltas",
        target: "Core / oblicuos",
        tip: "Movimiento lento en el crunch bici, control total en la plancha lateral.",
        tags: ["Tempo control", "Estética"],
        muscleGroup: "abdomen",
        alternatives: [
          alt("Plancha con rotación", "abdomen"),
          alt("Rueda abdominal", "abdomen"),
          alt("Crunch en polea", "abdomen"),
          alt("Elevación de piernas colgado", "abdomen"),
        ],
      }),
    ],
  },
];

export function findExerciseName(exerciseId: string): string | undefined {
  for (const day of ROUTINE) {
    for (const exercise of day.exercises) {
      if (exercise.id === exerciseId) return exercise.name;
      const found = exercise.alternatives.find((a) => a.id === exerciseId);
      if (found) return found.name;
    }
  }
  return altCache.get(exerciseId)?.name;
}

export function findMuscleGroup(exerciseId: string): MuscleGroup | undefined {
  for (const day of ROUTINE) {
    for (const exercise of day.exercises) {
      if (exercise.id === exerciseId) return exercise.muscleGroup;
      const found = exercise.alternatives.find((a) => a.id === exerciseId);
      if (found) return found.muscleGroup;
    }
  }
  return altCache.get(exerciseId)?.muscleGroup;
}

export function getDay(dayId: string): RoutineDay | undefined {
  return ROUTINE.find((d) => d.id === dayId);
}
