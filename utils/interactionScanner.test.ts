import { describe, it, expect, vi, beforeEach } from 'vitest';
import { getGuidanceForElement, scanInteractions } from './interactionScanner';
import { GUIDANCE_ITEMS } from './guidanceData';

// We'll mock GUIDANCE_ITEMS to have controlled test data
vi.mock('./guidanceData', () => ({
  GUIDANCE_ITEMS: [
    {
      id: 'test-id-1',
      type: 'button',
      action_description: 'Test Action Description',
      robot_sentence: 'Test robot sentence 1'
    },
    {
      id: 'test-id-2',
      type: 'link',
      // Missing action_description to test default 'Interact' fallback
      robot_sentence: 'Test robot sentence 2'
    }
  ]
}));

describe('interactionScanner', () => {
  beforeEach(() => {
    // Clear the body before each test to ensure a clean slate
    document.body.innerHTML = '';
  });

  describe('getGuidanceForElement', () => {
    it('returns null if target is null', () => {
      expect(getGuidanceForElement(null)).toBeNull();
    });

    it('returns null if target or its ancestors do not have the data-guidance-target attribute', () => {
      const div = document.createElement('div');
      div.className = 'some-class';
      document.body.appendChild(div);

      expect(getGuidanceForElement(div)).toBeNull();
    });

    it('returns null if the extracted ID does not exist in GUIDANCE_ITEMS', () => {
      const div = document.createElement('div');
      div.setAttribute('data-guidance-target', 'unknown-id');
      document.body.appendChild(div);

      expect(getGuidanceForElement(div)).toBeNull();
    });

    it('returns the correct InteractionData when a matching ID is found', () => {
      const div = document.createElement('div');
      div.setAttribute('data-guidance-target', 'test-id-1');
      document.body.appendChild(div);

      const result = getGuidanceForElement(div);

      expect(result).toEqual({
        id: 'test-id-1',
        type: 'button',
        description: 'Test Action Description',
        action: 'Click',
        robot_sentence: 'Test robot sentence 1'
      });
    });

    it('defaults description to "Interact" if action_description is not provided', () => {
      const div = document.createElement('div');
      div.setAttribute('data-guidance-target', 'test-id-2');
      document.body.appendChild(div);

      const result = getGuidanceForElement(div);

      expect(result).toEqual({
        id: 'test-id-2',
        type: 'link',
        description: 'Interact', // default fallback
        action: 'Click',
        robot_sentence: 'Test robot sentence 2'
      });
    });

    it('works correctly for nested elements whose ancestor has the data-guidance-target attribute', () => {
      const parent = document.createElement('div');
      parent.setAttribute('data-guidance-target', 'test-id-1');

      const child = document.createElement('span');
      const grandchild = document.createElement('strong');
      grandchild.textContent = 'Click me';

      child.appendChild(grandchild);
      parent.appendChild(child);
      document.body.appendChild(parent);

      // We pass the deeply nested grandchild as the target
      const result = getGuidanceForElement(grandchild);

      expect(result).toEqual({
        id: 'test-id-1',
        type: 'button',
        description: 'Test Action Description',
        action: 'Click',
        robot_sentence: 'Test robot sentence 1'
      });
    });
  });

  describe('scanInteractions', () => {
    it('returns an empty Map (legacy compatibility function)', () => {
      const result = scanInteractions();
      expect(result).toBeInstanceOf(Map);
      expect(result.size).toBe(0);
    });
  });
});
