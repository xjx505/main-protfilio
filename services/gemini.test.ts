import { test, mock } from 'node:test';
import assert from 'node:assert';
import { sendMessageToGemini } from './gemini.ts';

test('sendMessageToGemini handles connection errors correctly', async () => {
  // Mock console.error to keep logs clean
  mock.method(console, 'error', () => {});

  // Mock the global fetch API so that it throws a network error,
  // which will successfully trigger the catch block in sendMessageToGemini.
  mock.method(global, 'fetch', () => Promise.reject(new Error('Network error')));

  const result = await sendMessageToGemini('hello');

  assert.strictEqual(
    result,
    'Connection Fault: Unable to reach the AI core. Please check your internet connection.',
    'It should return the correct error fallback message'
  );

  // Restore everything
  mock.restoreAll();
});
