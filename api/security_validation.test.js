import { test, describe, it, mock } from 'node:test';
import assert from 'node:assert';
import handler from './contact.js';
import nodemailer from 'nodemailer';

describe('Contact API Security', () => {
  it('should escape HTML in name and message to prevent XSS', async () => {
    let sentHtml = '';
    mock.method(nodemailer, 'createTransport', () => ({
      sendMail: async (opts) => {
        sentHtml = opts.html;
        return { messageId: '123' };
      }
    }));

    const req = {
      method: 'POST',
      body: {
        name: '<script>alert("xss")</script>',
        message: '<b>bold</b> <img src=x onerror=alert(1)>'
      }
    };
    const res = { status: () => ({ json: () => {} }) };

    await handler(req, res);

    assert.ok(!sentHtml.includes('<script>'));
    assert.ok(!sentHtml.includes('<img'));
  });
});
