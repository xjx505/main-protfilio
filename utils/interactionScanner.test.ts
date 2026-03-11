import { describe, it, expect } from 'vitest';
import { scanInteractions } from './interactionScanner';

describe('interactionScanner', () => {
  describe('scanInteractions', () => {
    it('returns an empty Map for legacy compatibility', () => {
      const result = scanInteractions();
      expect(result).toBeInstanceOf(Map);
      expect(result.size).toBe(0);
    });
  });
});
