import { render, screen, act } from '@testing-library/react';
import { ThemeProvider, useTheme } from './ThemeContext';
import { THEMES } from '../constants/themes';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';

const TestComponent = () => {
  const { currentTheme, setThemeId } = useTheme();
  return (
    <div>
      <span data-testid="theme-id">{currentTheme.id}</span>
      <button onClick={() => setThemeId('cyber-blue')}>Change Theme</button>
    </div>
  );
};

describe('ThemeContext', () => {
  beforeEach(() => {
    localStorage.clear();
    // Clear any side effects on document
    document.documentElement.style.cssText = '';
    document.body.className = '';
  });

  it('uses default theme when localStorage is empty', () => {
    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    );
    expect(screen.getByTestId('theme-id').textContent).toBe(THEMES[0].id);
  });

  it('loads saved theme from localStorage', () => {
    localStorage.setItem('abed_portfolio_theme', 'hacker');
    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    );
    expect(screen.getByTestId('theme-id').textContent).toBe('hacker');
  });

  it('falls back to default theme when localStorage has unknown theme', () => {
    localStorage.setItem('abed_portfolio_theme', 'unknown-theme-123');
    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    );
    expect(screen.getByTestId('theme-id').textContent).toBe(THEMES[0].id);
  });

  it('updates theme and saves to localStorage on setThemeId', async () => {
    const user = userEvent.setup();
    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    );

    expect(screen.getByTestId('theme-id').textContent).toBe(THEMES[0].id);

    await user.click(screen.getByText('Change Theme'));

    expect(screen.getByTestId('theme-id').textContent).toBe('cyber-blue');
    expect(localStorage.getItem('abed_portfolio_theme')).toBe('cyber-blue');
  });

  it('throws error when useTheme is used outside ThemeProvider', () => {
    // Suppress console.error for this test as it's expected
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    const ComponentWithoutProvider = () => {
      useTheme();
      return null;
    };

    expect(() => render(<ComponentWithoutProvider />)).toThrow('useTheme must be used within a ThemeProvider');

    consoleSpy.mockRestore();
  });
});
