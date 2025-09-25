export function colorForRisk(value: number): string {
  if (value >= 75) return '#FF0000'; // Critique
  if (value >= 50) return '#FF8C00'; // Elevé
  if (value >= 25) return '#FFD700'; // Modéré
  return '#00B050';                  // Faible
}
