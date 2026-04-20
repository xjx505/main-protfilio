import test from 'node:test';
import assert from 'node:assert';
import handler from './genai.js';

test('missing API_KEY returns 500 error securely', async () => {
  const req = {
    method: 'POST',
    headers: { 'x-forwarded-for': '127.0.0.1', 'user-agent': 'test' },
    body: { input: 'hello' },
    socket: {}
  };
  let statusObj = {};
  const res = {
    status: (code) => {
      statusObj.code = code;
      return {
        json: (data) => {
          statusObj.data = data;
          return statusObj;
        }
      };
    }
  };

  delete process.env.API_KEY;
  const result = await handler(req, res);
  assert.strictEqual(statusObj.code, 500);
  assert.deepStrictEqual(statusObj.data, { reply: "My brain connection is a bit fuzzy right now. Try again?" });
});
