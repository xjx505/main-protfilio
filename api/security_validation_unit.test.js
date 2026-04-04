import { test, describe, it, mock } from 'node:test';
import assert from 'node:assert';
import handler from './contact.js';
import nodemailer from 'nodemailer';

describe('Contact API Security Validation', () => {
  mock.method(console, 'log', () => {});
  mock.method(console, 'error', () => {});

  it('should sanitize HTML from user input in the HTML email payload, but not in text/subject', async () => {
    const maliciousName = '<script>alert("name")</script>';
    const maliciousMessage = '<b>bold</b> and <a href="evil.com">evil link</a>';

    const req = {
      method: 'POST',
      body: { name: maliciousName, message: maliciousMessage }
    };

    let statusCode;
    const res = {
      status: (code) => {
        statusCode = code;
        return {
          json: () => {}
        };
      }
    };

    let mailOptionsSent;
    mock.method(nodemailer, 'createTransport', () => {
      return {
        sendMail: async (options) => {
          mailOptionsSent = options;
          return { messageId: 'test-msg-id-secure' };
        }
      };
    });

    await handler(req, res);

    assert.strictEqual(statusCode, 200, 'Handler should return 200 on success');
    assert.ok(mailOptionsSent, 'sendMail should have been called');

    // 1. Verify text and subject remain unescaped
    assert.strictEqual(mailOptionsSent.text, maliciousMessage, 'Text payload should remain unescaped');
    assert.ok(mailOptionsSent.subject.includes(maliciousName), 'Subject payload should contain unescaped name');

    // 2. Verify HTML payload is properly escaped
    assert.ok(!mailOptionsSent.html.includes('<script>'), 'HTML payload should not contain raw <script> tag');
    assert.ok(!mailOptionsSent.html.includes('<b>'), 'HTML payload should not contain raw <b> tag');
    assert.ok(mailOptionsSent.html.includes('&lt;script&gt;alert(&quot;name&quot;)&lt;/script&gt;'), 'HTML payload should escape malicious name');
    assert.ok(mailOptionsSent.html.includes('&lt;b&gt;bold&lt;/b&gt; and &lt;a href=&quot;evil.com&quot;&gt;evil link&lt;/a&gt;'), 'HTML payload should escape malicious message');
  });
});
