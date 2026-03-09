import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

describe('logger', () => {
  let logSpy: any;
  let warnSpy: any;
  let errorSpy: any;

  beforeEach(() => {
    vi.resetModules();
    logSpy = vi.spyOn(console, 'log').mockImplementation(() => {});
    warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
  });

  describe('when DEV is true', () => {
    it('should log to console.log', async () => {
      vi.stubEnv('DEV', 'true' as any);
      const { logger: devLogger } = await import('./logger.ts');
      devLogger.log('test message', 123);
      expect(logSpy).toHaveBeenCalledWith('test message', 123);
    });

    it('should warn to console.warn', async () => {
      vi.stubEnv('DEV', 'true' as any);
      const { logger: devLogger } = await import('./logger.ts');
      devLogger.warn('test warning', { obj: true });
      expect(warnSpy).toHaveBeenCalledWith('test warning', { obj: true });
    });

    it('should error to console.error', async () => {
      vi.stubEnv('DEV', 'true' as any);
      const { logger: devLogger } = await import('./logger.ts');
      const err = new Error('test error');
      devLogger.error('test error string', err);
      expect(errorSpy).toHaveBeenCalledWith('test error string', err);
    });
  });

  describe('when DEV is false', () => {
    it('should not log to console.log', async () => {
      vi.stubEnv('DEV', '' as any);
      const { logger: prodLogger } = await import('./logger.ts');
      prodLogger.log('test message');
      expect(logSpy).not.toHaveBeenCalled();
    });

    it('should not warn to console.warn', async () => {
      vi.stubEnv('DEV', '' as any);
      const { logger: prodLogger } = await import('./logger.ts');
      prodLogger.warn('test warning');
      expect(warnSpy).not.toHaveBeenCalled();
    });

    it('should not error to console.error', async () => {
      vi.stubEnv('DEV', '' as any);
      const { logger: prodLogger } = await import('./logger.ts');
      prodLogger.error('test error');
      expect(errorSpy).not.toHaveBeenCalled();
    });
  });
});
