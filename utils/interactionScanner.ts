
import { GUIDANCE_ITEMS } from './guidanceData';

export interface InteractionData {
  id: string;
  type: 'link' | 'button' | 'input' | 'interactive';
  description: string;
  action: string;
  robot_sentence: string;
}

export const getGuidanceForElement = (target: HTMLElement | null): InteractionData | null => {
    if (!target) return null;

    // 1. Precise Lookup: Look for the closest element with the specific data attribute
    const guidedElement = target.closest('[data-guidance-target]') as HTMLElement;

    if (!guidedElement) return null;

    // 2. Extract ID
    const id = guidedElement.getAttribute('data-guidance-target');
    if (!id) return null;

    // 3. Find matching data
    const item = GUIDANCE_ITEMS.find(i => i.id === id);
    
    if (item) {
        return {
            id: item.id,
            type: (item.type as any),
            description: item.action_description || 'Interact',
            action: 'Click',
            robot_sentence: item.robot_sentence
        };
    }

    return null;
};

// Legacy scanner (kept for compatibility signatures)
export const scanInteractions = (): Map<HTMLElement, InteractionData> => {
  return new Map();
};
