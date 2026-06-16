import { describe, it } from 'node:test';
import assert from 'node:assert';

const sanitizeHTML = (str) => {
  return String(str).replace(/[&<>"']/g, (match) => {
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

describe('sanitizeHTML function', () => {
  it('should escape dangerous characters', () => {
    const input = `<script>alert('xss')</script> & "wow"`;
    const expected = `&lt;script&gt;alert(&#39;xss&#39;)&lt;/script&gt; &amp; &quot;wow&quot;`;
    assert.strictEqual(sanitizeHTML(input), expected);
  });

  it('should safely coerce array inputs to strings before replacement', () => {
    const input = ['<script>', 'alert(1)', '</script>'];
    // String(['<script>', 'alert(1)', '</script>']) === '<script>,alert(1),</script>'
    const expected = `&lt;script&gt;,alert(1),&lt;/script&gt;`;
    assert.strictEqual(sanitizeHTML(input), expected);
  });

  it('should safely coerce object inputs to strings', () => {
    const input = { a: '<script>' };
    // String({ a: '<script>' }) === '[object Object]'
    const expected = `[object Object]`;
    assert.strictEqual(sanitizeHTML(input), expected);
  });

  it('should safely coerce numbers to strings', () => {
    const input = 12345;
    const expected = `12345`;
    assert.strictEqual(sanitizeHTML(input), expected);
  });

  it('should handle null correctly', () => {
    const input = null;
    const expected = `null`;
    assert.strictEqual(sanitizeHTML(input), expected);
  });

  it('should handle undefined correctly', () => {
    const input = undefined;
    const expected = `undefined`;
    assert.strictEqual(sanitizeHTML(input), expected);
  });
});
