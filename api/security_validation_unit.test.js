import { test, describe, it, mock } from 'node:test';
import assert from 'node:assert';
import handler from './contact.js';
import nodemailer from 'nodemailer';

describe('Security Validation - HTML Injection in Contact API', () => {
  mock.method(console, 'log', () => {});
  mock.method(console, 'error', () => {});

  it('should sanitize HTML payloads while leaving plain text unaffected', async () => {
    const maliciousName = '<script>alert("XSS")</script>';
    const maliciousMessage = 'Hello <img src="x" onerror="alert(1)"> & "quotes"';

    const req = {
      method: 'POST',
      body: { name: maliciousName, message: maliciousMessage }
    };

    let statusCode;
    let responseData;
    const res = {
      status: (code) => {
        statusCode = code;
        return {
          json: (data) => {
            responseData = data;
          }
        };
      }
    };

    let mailOptionsSent;
    mock.method(nodemailer, 'createTransport', () => {
      return {
        sendMail: async (options) => {
          mailOptionsSent = options;
          return { messageId: 'test-msg-id-123' };
        }
      };
    });

    const originalEmailUser = process.env.EMAIL_USER;
    const originalEmailPass = process.env.EMAIL_PASS;
    process.env.EMAIL_USER = 'test@example.com';
    process.env.EMAIL_PASS = 'testpass';

    await handler(req, res);

    process.env.EMAIL_USER = originalEmailUser;
    process.env.EMAIL_PASS = originalEmailPass;

    assert.strictEqual(statusCode, 200);
    assert.deepStrictEqual(responseData, { success: true });

    assert.ok(mailOptionsSent);

    // Plain text should be unaffected
    assert.strictEqual(mailOptionsSent.text, maliciousMessage);

    // HTML string should be escaped
    assert.ok(mailOptionsSent.html.includes('&lt;script&gt;alert(&quot;XSS&quot;)&lt;/script&gt;'));
    assert.ok(mailOptionsSent.html.includes('Hello &lt;img src=&quot;x&quot; onerror=&quot;alert(1)&quot;&gt; &amp; &quot;quotes&quot;'));
  });
});
