import { describe, expect, it } from 'vitest';

import {
  computePearsonCorrelation,
  describeCorrelation,
} from '@/utilities/correlation';

describe('coding and health correlation helpers', () => {
  it('returns null when fewer than 3 paired days are available or variance is zero', () => {
    expect(computePearsonCorrelation([1, 2], [3, 4])).toBeNull();
    expect(computePearsonCorrelation([4, 4, 4], [1, 2, 3])).toBeNull();
  });

  it('computes strong positive and negative correlations accurately', () => {
    expect(computePearsonCorrelation([1, 2, 3, 4], [2, 4, 6, 8])).toBe(1);
    expect(computePearsonCorrelation([1, 2, 3, 4], [8, 6, 4, 2])).toBe(-1);
  });

  it('formats readable correlation descriptions', () => {
    expect(describeCorrelation(null, 'sleep')).toContain('Unable to calculate');
    expect(describeCorrelation(0.05, 'steps')).toContain('Little to no link');
    expect(describeCorrelation(0.82, 'sleep')).toBe(
      'Strong positive correlation with sleep (r = 0.82).',
    );
    expect(describeCorrelation(-0.45, 'steps')).toBe(
      'Moderate negative correlation with steps (r = -0.45).',
    );
  });
});
