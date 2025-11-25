import { formatDate, formatCurrency, isExpired } from '../formatters';

describe('Formatters', () => {
  describe('formatDate', () => {
    it('formats date correctly', () => {
      const date = '2024-11-25T10:00:00Z';
      const formatted = formatDate(date);
      expect(formatted).toMatch(/\d{2}\/\d{2}\/\d{4}/);
    });

    it('returns N/A for undefined', () => {
      expect(formatDate(undefined)).toBe('N/A');
    });
  });

  describe('formatCurrency', () => {
    it('formats currency correctly', () => {
      const amount = 25000000;
      const formatted = formatCurrency(amount);
      expect(formatted).toContain('25');
    });

    it('returns N/A for undefined', () => {
      expect(formatCurrency(undefined)).toBe('N/A');
    });
  });

  describe('isExpired', () => {
    it('returns true for expired date', () => {
      const expiredDate = '2020-01-01';
      expect(isExpired(expiredDate)).toBe(true);
    });

    it('returns false for future date', () => {
      const futureDate = '2030-01-01';
      expect(isExpired(futureDate)).toBe(false);
    });

    it('returns false for undefined', () => {
      expect(isExpired(undefined)).toBe(false);
    });
  });
});
