import { formatPercentage, cn, formatDate } from '@/lib/utils';

describe('formatPercentage', () => {
  it('formats positive with plus sign', () => {
    expect(formatPercentage(12.5)).toBe('+12.5%');
  });

  it('formats negative with minus sign', () => {
    expect(formatPercentage(-2.1)).toBe('-2.1%');
  });

  it('formats zero with plus sign', () => {
    expect(formatPercentage(0)).toBe('+0.0%');
  });
});

describe('cn', () => {
  it('joins class names', () => {
    expect(cn('foo', 'bar')).toBe('foo bar');
  });

  it('filters falsy values', () => {
    expect(cn('foo', false, null, undefined, 'bar')).toBe('foo bar');
  });

  it('returns empty string for no classes', () => {
    expect(cn()).toBe('');
  });
});

describe('formatDate', () => {
  it('formats date string', () => {
    const result = formatDate('2025-01-15');
    expect(result).toContain('Jan');
    expect(result).toContain('15');
    expect(result).toContain('2025');
  });
});
