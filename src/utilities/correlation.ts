export interface DailyHealthMetric {
  date: string; // yyyy-MM-dd
  steps: number;
  sleepHours: number;
}

export interface PairedCodingHealthDay {
  date: string;
  codingHours: number;
  steps: number;
  sleepHours: number;
}

export const computePearsonCorrelation = (
  xs: number[],
  ys: number[],
): number | null => {
  if (xs.length !== ys.length || xs.length < 3) {
    return null;
  }

  const n = xs.length;
  const meanX = xs.reduce((acc, value) => acc + value, 0) / n;
  const meanY = ys.reduce((acc, value) => acc + value, 0) / n;

  let numerator = 0;
  let denomX = 0;
  let denomY = 0;

  for (let i = 0; i < n; i++) {
    const dx = xs[i] - meanX;
    const dy = ys[i] - meanY;
    numerator += dx * dy;
    denomX += dx * dx;
    denomY += dy * dy;
  }

  const denominator = Math.sqrt(denomX * denomY);
  if (denominator === 0) {
    return null;
  }

  return Number((numerator / denominator).toFixed(2));
};

export const describeCorrelation = (
  score: number | null,
  metricLabel: string,
): string => {
  if (score === null) {
    return `Unable to calculate a coding-time and ${metricLabel} correlation from the available data.`;
  }

  const absScore = Math.abs(score);
  if (absScore < 0.2) {
    return `Little to no link between coding time and ${metricLabel} this week.`;
  }

  const strength = absScore >= 0.6 ? 'Strong' : 'Moderate';
  const direction = score > 0 ? 'positive' : 'negative';
  return `${strength} ${direction} correlation with ${metricLabel} (r = ${score}).`;
};
