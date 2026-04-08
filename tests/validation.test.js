import { describe, it, expect, vi, beforeEach } from 'vitest';
import {
  validateEmail,
  validatePassword,
  validateTaskTitle,
} from '@/utils/validation';

describe('Validation Utilities', () => {
  describe('validateEmail', () => {
    it('should validate correct emails', () => {
      expect(validateEmail('test@example.com')).toBe(true);
      expect(validateEmail('user.name+tag@example.co.uk')).toBe(true);
    });

    it('should reject invalid emails', () => {
      expect(validateEmail('invalid')).toBe(false);
      expect(validateEmail('test@')).toBe(false);
      expect(validateEmail('@example.com')).toBe(false);
    });
  });

  describe('validatePassword', () => {
    it('should validate passwords with at least 8 characters', () => {
      expect(validatePassword('password123')).toBe(true);
      expect(validatePassword('securepass')).toBe(true);
    });

    it('should reject passwords shorter than 8 characters', () => {
      expect(validatePassword('pass')).toBe(false);
      expect(validatePassword('')).toBe(false);
      expect(validatePassword('1234567')).toBe(false);
    });
  });

  describe('validateTaskTitle', () => {
    it('should validate non-empty task titles', () => {
      expect(validateTaskTitle('Buy groceries')).toBe(true);
      expect(validateTaskTitle('Complete project')).toBe(true);
    });

    it('should reject empty or whitespace-only titles', () => {
      expect(validateTaskTitle('')).toBe(false);
      expect(validateTaskTitle('   ')).toBe(false);
    });

    it('should reject titles longer than max length', () => {
      const longTitle = 'a'.repeat(201);
      expect(validateTaskTitle(longTitle)).toBe(false);
    });
  });
});
