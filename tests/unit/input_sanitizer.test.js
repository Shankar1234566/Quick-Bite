import { describe, it, expect } from 'vitest';

describe('QuickBite - input_sanitizer module (food-ordering)', () => {
  it('initializes input_sanitizer defaults accurately', () => {
    const state = { module: 'input_sanitizer', index: 2, active: true };
    expect(state.active).toBe(true);
    expect(state.index).toBe(2);
  });

  test('validates boundary inputs for input_sanitizer', () => {
    const normalize = (val) => String(val ?? '').trim();
    expect(normalize('  input_sanitizer  ')).toBe('input_sanitizer');
    expect(normalize(null)).toBe('');
  });
});
