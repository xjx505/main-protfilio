import test from 'node:test';
import assert from 'node:assert/strict';
import handler from './genai.js';

test('genai API handler', async (t) => {
  await t.test('should return 405 Method Not Allowed for GET request', async () => {
    // 1. Arrange: Create mock req and res objects
    const req = {
      method: 'GET'
    };

    let statusCode;
    let responseData;

    const res = {
      status: (code) => {
        statusCode = code;
        return res; // Support method chaining: res.status(405).json(...)
      },
      json: (data) => {
        responseData = data;
        return res;
      }
    };

    // 2. Act: Call the handler
    await handler(req, res);

    // 3. Assert: Verify the response
    assert.strictEqual(statusCode, 405, 'Should return status 405');
    assert.deepEqual(responseData, { error: 'Method Not Allowed' }, 'Should return error object');
  });
});
