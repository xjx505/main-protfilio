import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { getGuidanceForElement } from './interactionScanner';
import { GUIDANCE_ITEMS } from './guidanceData';

describe('interactionScanner', () => {
  describe('getGuidanceForElement', () => {
    let container: HTMLElement;

    beforeEach(() => {
      container = document.createElement('div');
      document.body.appendChild(container);
    });

    afterEach(() => {
      document.body.removeChild(container);
      container = null as any;
    });

    it('should return null if target is null', () => {
      const result = getGuidanceForElement(null);
      expect(result).toBeNull();
    });

    it('should return null if target and its ancestors do not have data-guidance-target attribute', () => {
      const element = document.createElement('div');
      container.appendChild(element);
      const result = getGuidanceForElement(element);
      expect(result).toBeNull();
    });

    it('should return null if data-guidance-target value is not found in GUIDANCE_ITEMS', () => {
      const element = document.createElement('div');
      element.setAttribute('data-guidance-target', 'unknown-id');
      container.appendChild(element);
      const result = getGuidanceForElement(element);
      expect(result).toBeNull();
    });

    it('should return the correct InteractionData when a valid element is provided', () => {
      // Find a valid item from GUIDANCE_ITEMS to use
      const validItem = GUIDANCE_ITEMS[0];
      const element = document.createElement('div');
      element.setAttribute('data-guidance-target', validItem.id);
      container.appendChild(element);

      const result = getGuidanceForElement(element);

      expect(result).not.toBeNull();
      expect(result).toEqual({
        id: validItem.id,
        type: validItem.type,
        description: validItem.action_description || 'Interact',
        action: 'Click',
        robot_sentence: validItem.robot_sentence
      });
    });

    it('should return the correct InteractionData when a child of a valid element is provided', () => {
      const validItem = GUIDANCE_ITEMS[0];

      const parentElement = document.createElement('div');
      parentElement.setAttribute('data-guidance-target', validItem.id);

      const childElement = document.createElement('span');
      parentElement.appendChild(childElement);

      container.appendChild(parentElement);

      const result = getGuidanceForElement(childElement);

      expect(result).not.toBeNull();
      expect(result).toEqual({
        id: validItem.id,
        type: validItem.type,
        description: validItem.action_description || 'Interact',
        action: 'Click',
        robot_sentence: validItem.robot_sentence
      });
    });
  });
});
