export type StrengthTier = "Novato" | "Intermedio" | "Avanzado" | "Élite";

export type AnchorCategory = "pierna" | "empuje" | "cadera" | "tiron";

interface Thresholds {
  novato: number;
  intermedio: number;
  avanzado: number;
}

interface AnchorExercise {
  id: string;
  label: string;
  thresholds: Thresholds;
}

interface Anchor {
  category: AnchorCategory;
  title: string;
  exercises: AnchorExercise[];
}

/**
 * Ratio = mejor peso registrado / peso corporal actual.
 * Para mancuernas se asume que el peso registrado es el total (ambas mancuernas sumadas).
 * Dominadas usa peso adicional lastrado (0 si es a peso corporal); Jalón usa el peso de la máquina.
 * Prensa y Hip thrust tienen umbrales más altos porque su relación típica peso/peso-corporal es mayor.
 */
export const STRENGTH_ANCHORS: Anchor[] = [
  {
    category: "pierna",
    title: "Pierna",
    exercises: [
      {
        id: "pierna_a-sentadilla-libre-o-hack",
        label: "Sentadilla / Hack",
        thresholds: { novato: 0.75, intermedio: 1.25, avanzado: 1.75 },
      },
      {
        id: "pierna_a-prensa-45",
        label: "Prensa 45°",
        thresholds: { novato: 1.5, intermedio: 2.5, avanzado: 3.5 },
      },
    ],
  },
  {
    category: "empuje",
    title: "Empuje",
    exercises: [
      {
        id: "empuje-press-inclinado-con-mancuernas",
        label: "Press inclinado",
        thresholds: { novato: 0.75, intermedio: 1.25, avanzado: 1.75 },
      },
      {
        id: "empuje-press-plano-con-barra",
        label: "Press plano",
        thresholds: { novato: 0.75, intermedio: 1.25, avanzado: 1.75 },
      },
    ],
  },
  {
    category: "cadera",
    title: "Cadera",
    exercises: [
      {
        id: "pierna_b-peso-muerto-rumano",
        label: "Peso muerto rumano",
        thresholds: { novato: 0.75, intermedio: 1.25, avanzado: 1.75 },
      },
      {
        id: "pierna_b-hip-thrust",
        label: "Hip thrust",
        thresholds: { novato: 1.0, intermedio: 1.75, avanzado: 2.5 },
      },
    ],
  },
  {
    category: "tiron",
    title: "Tirón",
    exercises: [
      {
        id: "tiron-dominadas-o-jalon-al-pecho",
        label: "Dominadas (peso adicional)",
        thresholds: { novato: 0.15, intermedio: 0.4, avanzado: 0.7 },
      },
      {
        id: "alt-jalon-agarre-neutro-o-supino",
        label: "Jalón al pecho",
        thresholds: { novato: 0.5, intermedio: 0.9, avanzado: 1.3 },
      },
    ],
  },
];

export function classifyTier(ratio: number, t: Thresholds): StrengthTier {
  if (ratio < t.novato) return "Novato";
  if (ratio < t.intermedio) return "Intermedio";
  if (ratio < t.avanzado) return "Avanzado";
  return "Élite";
}
