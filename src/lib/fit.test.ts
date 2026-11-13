import {describe, expect, it} from 'vitest';
import {displayUnits} from './fit';

describe('displayUnits', () => {
  it('counts an ordinary letter as 0.7, whatever its case', () => {
    expect(displayUnits('rome')).toBeCloseTo(displayUnits('ROMe'));
    expect(displayUnits('AB')).toBeCloseTo(1.4);
  });

  it('counts narrow letters and spaces as less, and M and W as more', () => {
    expect(displayUnits('I I')).toBeCloseTo(0.99);
    expect(displayUnits('MW')).toBeCloseTo(1.96);
  });

  it('is never smaller than the widths measured in the browser', () => {
    // Measured on 2026-11-13 at weight 900 with -0.05em letter spacing.
    expect(displayUnits('Rio de Janeiro')).toBeGreaterThan(7.43);
    expect(displayUnits('Thessaloniki')).toBeGreaterThan(6.95);
    expect(displayUnits('Warsaw')).toBeGreaterThan(4.44);
    expect(displayUnits('São Paulo')).toBeGreaterThan(5.34);
    expect(displayUnits('Johannesburg')).toBeGreaterThan(8.06);
    expect(displayUnits('Wolverhampton')).toBeGreaterThan(8.94);
  });
});
