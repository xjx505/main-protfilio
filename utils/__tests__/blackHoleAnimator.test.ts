import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { createBlackHoleAnimator } from '../blackHoleAnimator';

describe('BlackHoleAnimator', () => {
  beforeEach(() => {
    // Mock window features used in constructor
    vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: false }));
    vi.stubGlobal('requestAnimationFrame', vi.fn((cb) => setTimeout(() => cb(performance.now()), 16)));
    vi.stubGlobal('cancelAnimationFrame', vi.fn((id) => clearTimeout(id)));

    // Clear global instance if it exists
    if (typeof window !== 'undefined') {
      (window as any).blackHoleAnimator = undefined;
    }
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should create an instance successfully', () => {
    const animator = createBlackHoleAnimator();
    expect(animator).toBeDefined();
    expect(typeof animator.suck).toBe('function');
    expect(typeof animator.cancel).toBe('function');
    expect(typeof animator.pause).toBe('function');
    expect(typeof animator.resume).toBe('function');
    expect(animator.activeCount).toBe(0);
  });

  it('should toggle pause state', () => {
    const animator = createBlackHoleAnimator();

    // Test pause
    animator.pause();
    expect((animator as any).isPaused).toBe(true);

    // Test resume
    animator.resume();
    expect((animator as any).isPaused).toBe(false);
  });

  it('should cancel active animation and cleanup', () => {
    const animator = createBlackHoleAnimator();

    // Manually set some state to test cleanup
    (animator as any).rAFId = 123;
    (animator as any).activeClones = new Set([{}]);
    (animator as any).clones = [{ original: document.createElement('div'), node: document.createElement('div') }];
    (animator as any).overlay = document.createElement('div');

    animator.cancel();

    expect((animator as any).rAFId).toBeNull();
    expect((animator as any).activeClones.size).toBe(0);
    expect((animator as any).clones.length).toBe(0);
    expect((animator as any).overlay).toBeNull();
  });

  it('should set global instance on window', async () => {
    // Dynamically re-import the file to trigger the top-level window assignment
    vi.resetModules();
    await import('../blackHoleAnimator');

    expect((window as any).blackHoleAnimator).toBeDefined();
    expect(typeof (window as any).blackHoleAnimator.suck).toBe('function');
  });

  it('should handle suck method safely if holeSelector does not exist', () => {
    const animator = createBlackHoleAnimator();
    const mockQuerySelector = vi.spyOn(document, 'querySelector').mockReturnValue(null);

    // Should not throw, should just log error and return
    expect(() => animator.suck()).not.toThrow();

    mockQuerySelector.mockRestore();
  });
});
