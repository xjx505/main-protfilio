import test from 'node:test';
import assert from 'node:assert';

const sanitizeHTML = (str) => {
  if (typeof str !== 'string') return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
};

test('HTML Sanitization Logic', async (t) => {
  await t.test('escapes malicious HTML tags', () => {
    const input = '<script>alert("XSS")</script>';
    const expected = '&lt;script&gt;alert(&quot;XSS&quot;)&lt;/script&gt;';
    assert.strictEqual(sanitizeHTML(input), expected);
  });

  await t.test('escapes attributes and quotes', () => {
    const input = '<img src="x" onerror=\'alert(1)\' />';
    const expected = '&lt;img src=&quot;x&quot; onerror=&#39;alert(1)&#39; /&gt;';
    assert.strictEqual(sanitizeHTML(input), expected);
  });

  await t.test('handles non-string inputs gracefully', () => {
    assert.strictEqual(sanitizeHTML(null), '');
    assert.strictEqual(sanitizeHTML(undefined), '');
    assert.strictEqual(sanitizeHTML(123), '');
  });
});
