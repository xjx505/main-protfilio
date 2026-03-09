import { render, screen } from '@testing-library/react';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { ThemeProvider, useTheme } from './ThemeContext';
import { THEMES } from '../constants/themes';
import userEvent from '@testing-library/user-event';
import React from 'react';

// Dummy component to consume the context
const DummyComponent = () => {
  const { currentTheme, setThemeId } = useTheme();

  return (
    <div>
      <span data-testid="theme-name">{currentTheme.name}</span>
      <span data-testid="theme-id">{currentTheme.id}</span>
      <button onClick={() => setThemeId(THEMES[1].id)}>Set Theme 1</button>
      <button onClick={() => setThemeId('invalid-theme')}>Set Invalid Theme</button>
      <button onClick={() => setThemeId('windows-os')}>Set Windows Theme</button>
    </div>
  );
};

describe('ThemeContext', () => {
  beforeEach(() => {
    // Clear localStorage
    localStorage.clear();
    // Clear document element styles and classes
    document.documentElement.style.cssText = '';
    document.body.className = '';
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('provides the default theme (THEMES[0]) initially', () => {
    render(
      <ThemeProvider>
        <DummyComponent />
      </ThemeProvider>
    );

    expect(screen.getByTestId('theme-name').textContent).toBe(THEMES[0].name);
    expect(screen.getByTestId('theme-id').textContent).toBe(THEMES[0].id);
  });

  it('loads theme from localStorage if available and valid', () => {
    localStorage.setItem('abed_portfolio_theme', THEMES[2].id);

    render(
      <ThemeProvider>
        <DummyComponent />
      </ThemeProvider>
    );

    expect(screen.getByTestId('theme-id').textContent).toBe(THEMES[2].id);
  });

  it('falls back to default theme if localStorage has invalid theme', () => {
    localStorage.setItem('abed_portfolio_theme', 'non-existent-theme');

    render(
      <ThemeProvider>
        <DummyComponent />
      </ThemeProvider>
    );

    expect(screen.getByTestId('theme-id').textContent).toBe(THEMES[0].id);
  });

  it('updates theme and localStorage when setThemeId is called with valid id', async () => {
    const user = userEvent.setup();
    render(
      <ThemeProvider>
        <DummyComponent />
      </ThemeProvider>
    );

    await user.click(screen.getByText('Set Theme 1'));

    expect(screen.getByTestId('theme-id').textContent).toBe(THEMES[1].id);
    expect(localStorage.getItem('abed_portfolio_theme')).toBe(THEMES[1].id);
  });

  it('ignores invalid theme ids when setThemeId is called', async () => {
    const user = userEvent.setup();
    render(
      <ThemeProvider>
        <DummyComponent />
      </ThemeProvider>
    );

    await user.click(screen.getByText('Set Invalid Theme'));

    // Should still be default
    expect(screen.getByTestId('theme-id').textContent).toBe(THEMES[0].id);
    expect(localStorage.getItem('abed_portfolio_theme')).toBeNull(); // Was not set because invalid
  });

  it('throws an error if useTheme is used outside of ThemeProvider', () => {
    // Suppress console.error for the expected error
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => render(<DummyComponent />)).toThrow('useTheme must be used within a ThemeProvider');

    consoleError.mockRestore();
  });

  it('applies CSS variables to document.documentElement', () => {
    render(
      <ThemeProvider>
        <DummyComponent />
      </ThemeProvider>
    );

    const rootStyles = document.documentElement.style;
    const c = THEMES[0].colors;

    expect(rootStyles.getPropertyValue('--color-accent')).toBe(c.accent);
    expect(rootStyles.getPropertyValue('--color-bg')).toBe(c.bg);
    expect(rootStyles.getPropertyValue('--color-card')).toBe(c.card);
    expect(rootStyles.getPropertyValue('--color-border')).toBe(c.border);
    expect(rootStyles.getPropertyValue('--color-text-main')).toBe(c.textMain);
    expect(rootStyles.getPropertyValue('--color-text-muted')).toBe(c.textMuted);

    // Test the hexToRgb conversion result
    expect(rootStyles.getPropertyValue('--color-accent-rgb')).toBeTruthy();
  });

  it('toggles the theme-windows body class correctly', async () => {
    const user = userEvent.setup();
    render(
      <ThemeProvider>
        <DummyComponent />
      </ThemeProvider>
    );

    // Initially not windows theme
    expect(document.body.classList.contains('theme-windows')).toBe(false);

    // Change to windows theme
    await user.click(screen.getByText('Set Windows Theme'));
    expect(document.body.classList.contains('theme-windows')).toBe(true);

    // Change back to a non-windows theme
    await user.click(screen.getByText('Set Theme 1'));
    expect(document.body.classList.contains('theme-windows')).toBe(false);
  });
});
