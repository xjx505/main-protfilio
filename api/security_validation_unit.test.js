import test from 'node:test';
import assert from 'node:assert';
import { sanitizeHTML } from './contact.js';

test('sanitizeHTML escapes dangerous characters', () => {
  const input = '<script>alert("xss")</script> & it\'s dangerous';
  const expected = '&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt; &amp; it&#39;s dangerous';
  const result = sanitizeHTML(input);
  assert.strictEqual(result, expected);
});

test('sanitizeHTML handles non-string inputs gracefully', () => {
  assert.strictEqual(sanitizeHTML(null), null);
  assert.strictEqual(sanitizeHTML(undefined), undefined);
  assert.strictEqual(sanitizeHTML(123), '123');
  assert.strictEqual(sanitizeHTML(['<script>']), '&lt;script&gt;');
  assert.strictEqual(sanitizeHTML({}), '[object Object]');
});

test('sanitizeHTML handles strings without dangerous characters', () => {
  const input = 'Safe string without special characters';
  const result = sanitizeHTML(input);
  assert.strictEqual(result, input);
});
