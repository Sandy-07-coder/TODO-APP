import { describe, it, expect } from 'vitest';
import { classNames, truncateText, sleep } from '@/utils/helpers';

describe('Helper Utilities', () => {
  describe('classNames', () => {
    it('should combine class names', () => {
      expect(classNames('btn', 'btn-primary', 'btn-lg')).toBe(
        'btn btn-primary btn-lg'
      );
    });

    it('should filter out falsy values', () => {
      expect(classNames('btn', false, 'btn-primary', null, 'btn-lg')).toBe(
        'btn btn-primary btn-lg'
      );
    });

    it('should handle empty input', () => {
      expect(classNames()).toBe('');
    });
  });

  describe('truncateText', () => {
    it('should truncate long text', () => {
      const text = 'This is a very long text that should be truncated';
      const result = truncateText(text, 20);
      expect(result).toBe('This is a very long ...');
      expect(result.length).toBeLessThanOrEqual(23);
    });

    it('should not truncate short text', () => {
      const text = 'Short';
      expect(truncateText(text, 20)).toBe('Short');
    });

    it('should handle empty text', () => {
      expect(truncateText('')).toBe('');
    });
  });

  describe('sleep', () => {
    it('should resolve after specified time', async () => {
      const startTime = Date.now();
      await sleep(100);
      const endTime = Date.now();
      expect(endTime - startTime).toBeGreaterThanOrEqual(100);
    });
  });
});
