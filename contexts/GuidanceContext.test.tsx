import React from 'react';
import { renderHook, act } from '@testing-library/react';
import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest';
import { GuidanceProvider, useGuidance } from './GuidanceContext';

// Mock interactionScanner to avoid DOM manipulation issues in tests
vi.mock('../utils/interactionScanner', () => ({
  scanInteractions: vi.fn(() => new Map())
}));

describe('useGuidance', () => {
  beforeEach(() => {
    sessionStorage.clear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('throws an error if used outside of GuidanceProvider', () => {
    // Suppress console.error since we expect an error to be thrown
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => renderHook(() => useGuidance())).toThrow('useGuidance must be used within a GuidanceProvider');

    consoleError.mockRestore();
  });

  it('returns default context values', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <GuidanceProvider>{children}</GuidanceProvider>
    );

    const { result } = renderHook(() => useGuidance(), { wrapper });

    expect(result.current.isHelpMode).toBe(true);
    expect(result.current.isOverlayVisible).toBe(false);
    expect(result.current.viewMode).toBe('standard');
    expect(result.current.isRobotHidden).toBe(true);
    expect(result.current.robotPreferences.textSize).toBe(14);
  });

  it('toggles robot hidden state', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <GuidanceProvider>{children}</GuidanceProvider>
    );

    const { result } = renderHook(() => useGuidance(), { wrapper });

    expect(result.current.isRobotHidden).toBe(true);

    act(() => {
      result.current.toggleRobotHidden();
    });

    expect(result.current.isRobotHidden).toBe(false);
  });

  it('reveals robot explicitly', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <GuidanceProvider>{children}</GuidanceProvider>
    );

    const { result } = renderHook(() => useGuidance(), { wrapper });

    act(() => {
      result.current.revealRobot();
    });

    expect(result.current.isRobotHidden).toBe(false);
  });

  it('disables help mode', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <GuidanceProvider>{children}</GuidanceProvider>
    );

    const { result } = renderHook(() => useGuidance(), { wrapper });

    act(() => {
      result.current.disableHelpMode();
    });

    expect(result.current.isHelpMode).toBe(false);
  });

  it('updates view mode', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <GuidanceProvider>{children}</GuidanceProvider>
    );

    const { result } = renderHook(() => useGuidance(), { wrapper });

    act(() => {
      result.current.setViewMode('minimal');
    });

    expect(result.current.viewMode).toBe('minimal');
  });

  it('updates robot preferences', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <GuidanceProvider>{children}</GuidanceProvider>
    );

    const { result } = renderHook(() => useGuidance(), { wrapper });

    act(() => {
      result.current.updateRobotPreferences({ textSize: 16 });
    });

    expect(result.current.robotPreferences.textSize).toBe(16);
    expect(sessionStorage.getItem('abed_robot_prefs')).toContain('"textSize":16');
  });

  it('resets robot preferences', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <GuidanceProvider>{children}</GuidanceProvider>
    );

    const { result } = renderHook(() => useGuidance(), { wrapper });

    act(() => {
      result.current.updateRobotPreferences({ textSize: 16 });
    });

    act(() => {
      result.current.resetPreferences();
    });

    expect(result.current.robotPreferences.textSize).toBe(14);
    expect(sessionStorage.getItem('abed_robot_prefs')).toBeNull();
  });
});
