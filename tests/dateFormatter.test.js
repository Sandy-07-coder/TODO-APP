import { describe, it, expect } from 'vitest';
import { formatDate, isPastDate, isToday } from '@/utils/dateFormatter';

describe('Date Formatter Utilities', () => {
  describe('formatDate', () => {
    it('should format dates correctly', () => {
      const date = new Date('2024-04-08');
      const formatted = formatDate(date, 'en-US');
      expect(formatted).toContain('Apr');
      expect(formatted).toContain('8');
    });

    it('should handle empty dates', () => {
      expect(formatDate('')).toBe('');
      expect(formatDate(null)).toBe('');
    });
  });

  describe('isPastDate', () => {
    it('should identify past dates', () => {
      const pastDate = new Date('2020-01-01');
      expect(isPastDate(pastDate)).toBe(true);
    });

    it('should identify future dates as not past', () => {
      const futureDate = new Date();
      futureDate.setFullYear(futureDate.getFullYear() + 1);
      expect(isPastDate(futureDate)).toBe(false);
    });

    it('should handle empty dates', () => {
      expect(isPastDate('')).toBe(false);
      expect(isPastDate(null)).toBe(false);
    });
  });

  describe('isToday', () => {
    it('should identify today\'s date', () => {
      const today = new Date();
      expect(isToday(today)).toBe(true);
    });

    it('should identify past dates as not today', () => {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      expect(isToday(yesterday)).toBe(false);
    });

    it('should handle empty dates', () => {
      expect(isToday('')).toBe(false);
      expect(isToday(null)).toBe(false);
    });
  });
});
