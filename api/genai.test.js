
import { test, beforeEach } from 'node:test';
import assert from 'node:assert';
import { isRateLimited, rateLimitMap } from './genai.js';

beforeEach(() => {
  rateLimitMap.clear();
});

test('isRateLimited should allow requests within the limit', () => {
  const identifier = 'test-client';
  for (let i = 0; i < 10; i++) {
    assert.strictEqual(isRateLimited(identifier), false, `Request ${i + 1} should not be limited`);
  }
});

test('isRateLimited should limit requests exceeding the limit', () => {
  const identifier = 'test-client';
  for (let i = 0; i < 10; i++) {
    isRateLimited(identifier);
  }
  assert.strictEqual(isRateLimited(identifier), true, 'The 11th request should be limited');
});

test('isRateLimited should handle multiple identifiers independently', () => {
  const clientA = 'client-a';
  const clientB = 'client-b';

  for (let i = 0; i < 10; i++) {
    isRateLimited(clientA);
  }

  assert.strictEqual(isRateLimited(clientA), true, 'Client A should be limited');
  assert.strictEqual(isRateLimited(clientB), false, 'Client B should NOT be limited');
});

test('isRateLimited should reset after the time window', (t) => {
  const identifier = 'test-client';
  const originalDateNow = Date.now;

  // Start with 10 requests
  for (let i = 0; i < 10; i++) {
    isRateLimited(identifier);
  }
  assert.strictEqual(isRateLimited(identifier), true, 'Should be limited initially');

  // Mock Date.now to simulate time passing (over 1 hour)
  const oneHourPlus = 60 * 60 * 1000 + 1000;
  const futureTime = Date.now() + oneHourPlus;
  Date.now = () => futureTime;

  try {
    assert.strictEqual(isRateLimited(identifier), false, 'Should NOT be limited after 1 hour');
  } finally {
    // Restore original Date.now
    Date.now = originalDateNow;
  }
});
