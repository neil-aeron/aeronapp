import { describe, expect, it } from 'vitest';
import { getPlan } from '../../public/aeron/pro-plans.mjs';

describe('Approved AERON plan rules', () => {
  it('charges $2.99 per month', () => {
    expect(getPlan('monthly')).toMatchObject({ cents: 299, interval: 'month', recurring: true });
  });
  it('charges $19.99 per year', () => {
    expect(getPlan('annual')).toMatchObject({ cents: 1999, interval: 'year', recurring: true });
  });
  it('prices lifetime at $29.99 once with no renewal', () => {
    expect(getPlan('lifetime')).toMatchObject({ cents: 2999, interval: null, recurring: false });
  });
  it('includes full personalization in Annual', () => {
    expect(getPlan('annual')?.customization).toBe(true);
  });
  it('includes full personalization in Lifetime', () => {
    expect(getPlan('lifetime')?.customization).toBe(true);
  });
  it('does not include full personalization in Monthly', () => {
    expect(getPlan('monthly')?.customization).toBe(false);
  });
});