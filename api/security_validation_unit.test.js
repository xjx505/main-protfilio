import { test, describe, it, mock } from 'node:test';
import assert from 'node:assert';
import handler from './contact.js';
import nodemailer from 'nodemailer';

describe('Contact API Handler - Security Validation', () => {
  // Mock console.log and console.error to avoid cluttering test output
  mock.method(console, 'log', () => {});
  mock.method(console, 'error', () => {});

  it('should sanitize HTML inputs in the html payload to prevent XSS/HTML injection', async () => {
    const maliciousName = '<script>alert("XSS Name")</script>';
    const maliciousMessage = '<b>Bold</b> and <iframe src="javascript:alert(1)"></iframe>';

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

    // Mock nodemailer createTransport
    let mailOptionsSent;
    mock.method(nodemailer, 'createTransport', () => {
      return {
        sendMail: async (options) => {
          mailOptionsSent = options;
          return { messageId: 'test-msg-id-security' };
        }
      };
    });

    // Mock process.env
    const originalEmailUser = process.env.EMAIL_USER;
    const originalEmailPass = process.env.EMAIL_PASS;
    process.env.EMAIL_USER = 'test@example.com';
    process.env.EMAIL_PASS = 'testpass';

    await handler(req, res);

    // Restore process.env
    process.env.EMAIL_USER = originalEmailUser;
    process.env.EMAIL_PASS = originalEmailPass;

    assert.strictEqual(statusCode, 200);
    assert.deepStrictEqual(responseData, { success: true });

    // Verify email was sent with correct data
    assert.ok(mailOptionsSent);

    // Ensure text payload remains unmodified to prevent raw HTML entities in plain text emails
    assert.strictEqual(mailOptionsSent.text, maliciousMessage);

    // Ensure HTML payload escapes dangerous characters
    assert.ok(!mailOptionsSent.html.includes('<script>'));
    assert.ok(mailOptionsSent.html.includes('&lt;script&gt;alert(&quot;XSS Name&quot;)&lt;/script&gt;'));

    assert.ok(!mailOptionsSent.html.includes('<b>'));
    assert.ok(mailOptionsSent.html.includes('&lt;b&gt;Bold&lt;/b&gt;'));

    assert.ok(!mailOptionsSent.html.includes('<iframe'));
    assert.ok(mailOptionsSent.html.includes('&lt;iframe'));
  });
});