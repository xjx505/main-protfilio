import { describe, it } from 'node:test';
import assert from 'node:assert';

const sanitizeHTML = (str) => {
  if (typeof str !== 'string') return '';
  return str.replace(/[&<>"']/g, (match) => {
    const escapeMap = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    };
    return escapeMap[match];
  });
};

describe('Security Validation: XSS Sanitization', () => {
  it('should sanitize HTML inputs to prevent XSS', () => {
    const input = '<script>alert("XSS")</script>&\'';
    const output = sanitizeHTML(input);
    assert.strictEqual(output, '&lt;script&gt;alert(&quot;XSS&quot;)&lt;/script&gt;&amp;&#39;');
  });

  it('should handle non-string inputs safely', () => {
    assert.strictEqual(sanitizeHTML(null), '');
    assert.strictEqual(sanitizeHTML(undefined), '');
  });
});
