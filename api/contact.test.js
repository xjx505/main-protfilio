import { test, describe, it, mock } from 'node:test';
import assert from 'node:assert';
import handler from './contact.js';
import nodemailer from 'nodemailer';

describe('Contact API Handler', () => {
  // Mock console.log and console.error to avoid cluttering test output
  mock.method(console, 'log', () => {});
  mock.method(console, 'error', () => {});

  it('should return 405 if method is not POST', async () => {
    const req = { method: 'GET' };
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

    await handler(req, res);

    assert.strictEqual(statusCode, 405);
    assert.deepStrictEqual(responseData, { error: 'Method Not Allowed' });
  });

  it('should return 400 if message is missing', async () => {
    const req = {
      method: 'POST',
      body: { name: 'Test User' } // Missing message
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

    await handler(req, res);

    assert.strictEqual(statusCode, 400);
    assert.deepStrictEqual(responseData, { error: 'Message is required' });
  });

  it('should send email and return 200 on success', async () => {
    const req = {
      method: 'POST',
      body: { name: 'Test User', message: 'Hello from test' }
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
          return { messageId: 'test-msg-id-123' };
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
    assert.strictEqual(mailOptionsSent.text, 'Hello from test');
    assert.strictEqual(mailOptionsSent.to, '60321021@udst.edu.qa');
  });

  it('should sanitize HTML inputs to prevent XSS in email clients', async () => {
    const req = {
      method: 'POST',
      body: {
        name: '<script>alert("name")</script>',
        message: '<img src="x" onerror="alert(\'message\')">'
      }
    };
    let statusCode;
    const res = {
      status: (code) => {
        statusCode = code;
        return { json: () => {} };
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
    assert.ok(mailOptionsSent);

    // Check plain text and subject remain unescaped
    assert.strictEqual(mailOptionsSent.text, '<img src="x" onerror="alert(\'message\')">');
    assert.strictEqual(mailOptionsSent.subject, 'New Suggestion from <script>alert("name")</script>');

    // Check HTML is escaped
    assert.ok(mailOptionsSent.html.includes('&lt;script&gt;alert(&quot;name&quot;)&lt;/script&gt;'));
    assert.ok(mailOptionsSent.html.includes('&lt;img src=&quot;x&quot; onerror=&quot;alert(&#39;message&#39;)&quot;&gt;'));

    // Check that raw tags are not present in the HTML output
    assert.strictEqual(mailOptionsSent.html.includes('<script>'), false);
    assert.strictEqual(mailOptionsSent.html.includes('<img '), false);
  });

  it('should return 500 if email sending fails', async () => {
    const req = {
      method: 'POST',
      body: { name: 'Test User', message: 'Hello from test' }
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

    // Mock nodemailer createTransport to throw an error
    mock.method(nodemailer, 'createTransport', () => {
      return {
        sendMail: async () => {
          throw new Error('Test error');
        }
      };
    });

    await handler(req, res);

    assert.strictEqual(statusCode, 500);
    assert.deepStrictEqual(responseData, { error: 'Failed to transmit message.' });
  });
});
