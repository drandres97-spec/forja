export type PrepSpeed = "Rápida" | "Elaborada";

export interface MealOption {
  id: string;
  name: string;
  kcal: number;
  protein: number;
  speed: PrepSpeed;
}

export interface MealSlot {
  id: string;
  title: string;
  kcalTarget: number;
  options: MealOption[];
}

export const DAILY_TARGET = {
  kcal: 2650,
  proteinG: 150,
  carbsG: 300,
  fatG: 70,
  baseWeightKg: 69,
};

export const NUTRITION_RULES = [
  "1.8–2.2 g de proteína por kg de peso corporal.",
  "Prioriza comida real por sobre ultraprocesados.",
  "Bebe 2-3 litros de agua al día.",
];

let optionCounter = 0;
function opt(name: string, kcal: number, protein: number, speed: PrepSpeed): MealOption {
  optionCounter += 1;
  return { id: `meal-opt-${optionCounter}`, name, kcal, protein, speed };
}

export const NUTRITION_PLAN: MealSlot[] = [
  {
    id: "desayuno",
    title: "Desayuno",
    kcalTarget: 550,
    options: [
      opt("Avena proteica con plátano y mantequilla de maní", 550, 35, "Rápida"),
      opt("Huevos con tostada integral y aguacate", 540, 32, "Elaborada"),
      opt("Tortitas de avena y proteína con miel", 560, 38, "Elaborada"),
      opt("Yogur griego con granola, plátano y miel", 530, 30, "Rápida"),
      opt("Wrap integral de huevo, queso fresco y espinaca", 550, 34, "Elaborada"),
    ],
  },
  {
    id: "media_manana",
    title: "Media mañana",
    kcalTarget: 300,
    options: [
      opt("Yogur griego con arándanos y nueces", 300, 20, "Rápida"),
      opt("Sándwich de pavo, pan integral y queso", 310, 24, "Rápida"),
      opt("Batido de proteína con leche y fruta", 290, 25, "Rápida"),
      opt("Tostada con requesón y miel", 300, 18, "Rápida"),
      opt("Dos huevos duros con fruta", 280, 16, "Elaborada"),
    ],
  },
  {
    id: "almuerzo",
    title: "Almuerzo",
    kcalTarget: 700,
    options: [
      opt("Pollo con arroz y ensalada", 700, 48, "Elaborada"),
      opt("Carne magra con papa y brócoli", 690, 45, "Elaborada"),
      opt("Salmón con quinoa y vegetales salteados", 710, 42, "Elaborada"),
      opt("Pavo molido con pasta integral y salsa de tomate", 700, 44, "Elaborada"),
      opt("Bowl de arroz, atún, frijoles y aguacate", 690, 40, "Rápida"),
    ],
  },
  {
    id: "pre_entreno",
    title: "Pre-entreno",
    kcalTarget: 250,
    options: [
      opt("Plátano, café y proteína", 250, 22, "Rápida"),
      opt("Tostada con miel y café", 240, 8, "Rápida"),
      opt("Batido de avena con fruta", 260, 15, "Rápida"),
      opt("Barra de cereal casera y café", 250, 10, "Rápida"),
    ],
  },
  {
    id: "post_entreno",
    title: "Post-entreno",
    kcalTarget: 350,
    options: [
      opt("Batido de proteína con fruta y arroz o avena", 350, 35, "Rápida"),
      opt("Batido de proteína con plátano y miel", 340, 32, "Rápida"),
      opt("Yogur griego con avena y fruta", 350, 28, "Rápida"),
      opt("Sándwich de pollo o pavo con pan blanco", 360, 30, "Elaborada"),
    ],
  },
  {
    id: "cena",
    title: "Cena",
    kcalTarget: 500,
    options: [
      opt("Pescado con quinoa y vegetales", 500, 38, "Elaborada"),
      opt("Tortilla de huevos con espinaca y queso fresco", 490, 32, "Elaborada"),
      opt("Pollo a la plancha con ensalada y aguacate", 500, 40, "Rápida"),
      opt("Salteado de pollo o tofu con vegetales y arroz integral", 510, 36, "Elaborada"),
      opt("Sopa de lentejas con huevo", 490, 28, "Rápida"),
    ],
  },
];
