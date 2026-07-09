export type BmiCategory =
  | "underweight"
  | "normal"
  | "overweight"
  | "obese";

export function kgFromLb(lb: number) {
  return lb * 0.45359237;
}

export function lbFromKg(kg: number) {
  return kg / 0.45359237;
}

export function cmFromIn(inches: number) {
  return inches * 2.54;
}

export function inFromCm(cm: number) {
  return cm / 2.54;
}

export function calculateBmi(weightKg: number, heightCm: number): number | null {
  if (heightCm <= 0 || weightKg <= 0) return null;
  const heightM = heightCm / 100;
  return weightKg / (heightM * heightM);
}

export function getBmiCategory(bmi: number): BmiCategory {
  if (bmi < 18.5) return "underweight";
  if (bmi < 25) return "normal";
  if (bmi < 30) return "overweight";
  return "obese";
}

export function getBmiLabel(category: BmiCategory): string {
  switch (category) {
    case "underweight":
      return "Underweight";
    case "normal":
      return "Healthy range";
    case "overweight":
      return "Above healthy";
    case "obese":
      return "High range";
  }
}

/** Map BMI to 0–100 for a simple gauge (16–35 spread). */
export function bmiToGaugePercent(bmi: number): number {
  const min = 16;
  const max = 35;
  return Math.min(100, Math.max(0, ((bmi - min) / (max - min)) * 100));
}
