import { test, describe } from 'node:test';
import assert from 'node:assert';
import { JSDOM } from 'jsdom';

// Setup DOM
const dom = new JSDOM('<!DOCTYPE html><html><body></body></html>', {
  url: 'http://localhost'
});
global.window = dom.window as any;
global.document = dom.window.document;
Object.defineProperty(global, 'navigator', {
  value: dom.window.navigator,
});
global.requestAnimationFrame = (callback) => setTimeout(callback, 0) as any;
global.cancelAnimationFrame = (id) => clearTimeout(id as any);

import { render, fireEvent } from '@testing-library/react';
import React from 'react';
import SpotlightCard from './SpotlightCard';

describe('SpotlightCard Component', () => {
  test('renders children correctly', () => {
    const { getByText } = render(
      <SpotlightCard>
        <div>Test Content</div>
      </SpotlightCard>
    );
    assert.ok(getByText('Test Content'), 'Children should be rendered');
  });

  test('applies custom className', () => {
    const { container } = render(
      <SpotlightCard className="custom-class">
        <div>Content</div>
      </SpotlightCard>
    );
    const card = container.firstChild as HTMLDivElement;
    assert.ok(card.className.includes('custom-class'), 'Custom class should be applied');
  });

  test('uses default spotlightColor', () => {
    const { container } = render(
      <SpotlightCard>
        <div>Content</div>
      </SpotlightCard>
    );
    const card = container.firstChild as HTMLDivElement;
    assert.equal(
      card.style.getPropertyValue('--spotlight-color'),
      'var(--color-accent)',
      'Should use default spotlight color'
    );
  });

  test('applies custom spotlightColor', () => {
    const { container } = render(
      <SpotlightCard spotlightColor="red">
        <div>Content</div>
      </SpotlightCard>
    );
    const card = container.firstChild as HTMLDivElement;
    assert.equal(
      card.style.getPropertyValue('--spotlight-color'),
      'red',
      'Should apply custom spotlight color'
    );
  });

  test('handles mouse movement correctly', () => {
    const { container } = render(
      <SpotlightCard>
        <div>Content</div>
      </SpotlightCard>
    );

    const card = container.firstChild as HTMLDivElement;

    // Mock getBoundingClientRect
    card.getBoundingClientRect = () => ({
      x: 10,
      y: 20,
      width: 100,
      height: 100,
      top: 20,
      right: 110,
      bottom: 120,
      left: 10,
      toJSON: () => {}
    });

    // Check initial properties
    assert.equal(card.style.getPropertyValue('--mouse-x'), '-1000px');
    assert.equal(card.style.getPropertyValue('--mouse-y'), '-1000px');

    // Trigger mouse move
    fireEvent.mouseMove(card, { clientX: 50, clientY: 60 });

    // Expected calculations:
    // x = clientX - rect.left = 50 - 10 = 40
    // y = clientY - rect.top = 60 - 20 = 40
    assert.equal(card.style.getPropertyValue('--mouse-x'), '40px', 'Mouse X property should be updated correctly');
    assert.equal(card.style.getPropertyValue('--mouse-y'), '40px', 'Mouse Y property should be updated correctly');
  });

  test('handles mouse movement gracefully when divRef is missing', () => {
    const { container } = render(
      <SpotlightCard>
        <div>Content</div>
      </SpotlightCard>
    );

    const card = container.firstChild as HTMLDivElement;

    assert.doesNotThrow(() => {
      fireEvent.mouseMove(card, { clientX: 0, clientY: 0 });
    });
  });
});
