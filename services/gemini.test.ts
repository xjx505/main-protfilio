import { test, mock } from 'node:test';
import assert from 'node:assert';
import { sendMessageToGemini } from './gemini.ts';

test('sendMessageToGemini handles connection errors correctly', async () => {
  // Mock console.error to keep logs clean
  mock.method(console, 'error', () => {});

  // Temporarily backup and set environment variables
  const originalApiKey = process.env.GEMINI_API_KEY;
  // Simulate invalid API key to prevent Google Cloud's default credential loading
  process.env.GEMINI_API_KEY = 'invalid_key';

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
  if (originalApiKey !== undefined) {
    process.env.GEMINI_API_KEY = originalApiKey;
  } else {
    delete process.env.GEMINI_API_KEY;
  }
});

test('sendMessageToGemini handles non-200 responses correctly', async () => {
  // Mock console.error to keep logs clean
  mock.method(console, 'error', () => {});

  // Temporarily backup and set environment variables
  const originalApiKey = process.env.GEMINI_API_KEY;
  process.env.GEMINI_API_KEY = 'invalid_key';

  // Mock the global fetch API to return a non-200 status,
  // testing the error path inside sendMessageToGemini.
  mock.method(global, 'fetch', () => Promise.resolve({
    ok: false,
    status: 500
  } as Response));

  const result = await sendMessageToGemini('hello');

  assert.strictEqual(
    result,
    'Connection Fault: Unable to reach the AI core. Please check your internet connection.',
    'It should return the correct error fallback message for non-200 responses'
  );

  // Restore everything
  mock.restoreAll();
  if (originalApiKey !== undefined) {
    process.env.GEMINI_API_KEY = originalApiKey;
  } else {
    delete process.env.GEMINI_API_KEY;
  }
});
