import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import Section from './Section';

// Mock framer-motion
vi.mock('framer-motion', async () => {
  const actual = await vi.importActual('framer-motion');
  return {
    ...actual,
    useInView: vi.fn(),
    motion: {
      div: ({ children, "data-testid": dataTestId, animate, initial, ...props }: any) => {
        // Just render a simple div, but add dataset attributes so we can verify the props passed to motion.div
        return (
          <div
            data-testid={dataTestId || "motion-div"}
            data-animate={JSON.stringify(animate)}
            data-initial={JSON.stringify(initial)}
            {...props}
          >
            {children}
          </div>
        );
      },
    },
  };
});

import { useInView } from 'framer-motion';

describe('Section Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders children correctly', () => {
    vi.mocked(useInView).mockReturnValue(true);
    render(
      <Section id="test-section" className="test-class">
        <p>Test Content</p>
      </Section>
    );
    expect(screen.getByText('Test Content')).toBeInTheDocument();
  });

  it('applies the correct id and custom className', () => {
    vi.mocked(useInView).mockReturnValue(true);
    const { container } = render(
      <Section id="my-unique-id" className="custom-test-class">
        <div>Content</div>
      </Section>
    );

    const section = container.querySelector('section');
    expect(section).toHaveAttribute('id', 'my-unique-id');
    expect(section).toHaveClass('custom-test-class');
    expect(section).toHaveClass('py-16'); // default class
  });

  it('animates in when in view', () => {
    vi.mocked(useInView).mockReturnValue(true);
    render(
      <Section id="test-view">
        <div>Content</div>
      </Section>
    );

    const motionDiv = screen.getByTestId('motion-div');
    expect(motionDiv).toHaveAttribute('data-animate', JSON.stringify({ opacity: 1, y: 0 }));
  });

  it('stays hidden when not in view', () => {
    vi.mocked(useInView).mockReturnValue(false);
    render(
      <Section id="test-not-in-view">
        <div>Content</div>
      </Section>
    );

    const motionDiv = screen.getByTestId('motion-div');
    expect(motionDiv).toHaveAttribute('data-animate', JSON.stringify({ opacity: 0, y: 50 }));
  });
});
