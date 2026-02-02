import { describe, it, expect } from 'vitest';
import { normalizeVersion, compareVersionsIgnoringSuffix } from './version';

describe('version utilities', () => {
  describe('normalizeVersion', () => {
    it('should remove -custom0 suffix', () => {
      expect(normalizeVersion('0.14.0-0-custom0')).toBe('0.14.0-0');
    });

    it('should remove -custom1 suffix', () => {
      expect(normalizeVersion('0.14.0-0-custom1')).toBe('0.14.0-0');
    });

    it('should handle version without custom suffix', () => {
      expect(normalizeVersion('0.14.0-0')).toBe('0.14.0-0');
    });

    it('should preserve other suffixes like -beta', () => {
      expect(normalizeVersion('1.2.3-beta.1-custom0')).toBe('1.2.3-beta.1');
    });

    it('should handle multiple digits in custom suffix', () => {
      expect(normalizeVersion('1.0.0-custom99')).toBe('1.0.0');
    });
  });

  describe('compareVersionsIgnoringSuffix', () => {
    it('should return true for identical versions', () => {
      expect(compareVersionsIgnoringSuffix('0.14.0-0', '0.14.0-0')).toBe(true);
    });

    it('should return true when one has custom suffix', () => {
      expect(compareVersionsIgnoringSuffix('0.14.0-0-custom0', '0.14.0-0')).toBe(true);
    });

    it('should return true when both have different custom suffixes', () => {
      expect(compareVersionsIgnoringSuffix('0.14.0-0-custom0', '0.14.0-0-custom1')).toBe(true);
    });

    it('should return false for different base versions', () => {
      expect(compareVersionsIgnoringSuffix('0.14.0-0', '0.14.0-1')).toBe(false);
    });

    it('should return false for different base versions with custom suffixes', () => {
      expect(compareVersionsIgnoringSuffix('0.14.0-0-custom0', '0.14.0-1-custom0')).toBe(false);
    });

    it('should handle beta versions correctly', () => {
      expect(compareVersionsIgnoringSuffix('1.2.3-beta.1-custom0', '1.2.3-beta.1')).toBe(true);
      expect(compareVersionsIgnoringSuffix('1.2.3-beta.1-custom0', '1.2.3-beta.2')).toBe(false);
    });
  });
});
