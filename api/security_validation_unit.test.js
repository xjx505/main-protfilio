import { test, describe, it } from 'node:test';
import assert from 'node:assert';
import { escapeHTML } from './contact.js';

describe('escapeHTML Security Sanitization', () => {
  it('should not modify plain text', () => {
    const input = 'Hello world 123';
    assert.strictEqual(escapeHTML(input), input);
  });

  it('should escape < and >', () => {
    const input = '<script>alert("xss")</script>';
    const expected = '&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;';
    assert.strictEqual(escapeHTML(input), expected);
  });

  it('should escape &', () => {
    const input = 'John & Jane';
    const expected = 'John &amp; Jane';
    assert.strictEqual(escapeHTML(input), expected);
  });

  it('should escape double and single quotes', () => {
    const input = 'She said "hello" and \'world\'';
    const expected = 'She said &quot;hello&quot; and &#039;world&#039;';
    assert.strictEqual(escapeHTML(input), expected);
  });

  it('should handle complex HTML injection payload', () => {
    const input = '<img src="x" onerror="alert(\'xss\')" />';
    const expected = '&lt;img src=&quot;x&quot; onerror=&quot;alert(&#039;xss&#039;)&quot; /&gt;';
    assert.strictEqual(escapeHTML(input), expected);
  });

  it('should handle undefined or null', () => {
    assert.strictEqual(escapeHTML(undefined), undefined);
    assert.strictEqual(escapeHTML(null), null);
    assert.strictEqual(escapeHTML(''), '');
  });
});
