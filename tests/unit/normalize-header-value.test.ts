import { describe, expect, it } from 'vitest';
import { headerValuesEqual, normalizeHeaderValue } from '../../src/headers/normalize-header-value.js';

describe('normalizeHeaderValue', () => {
  it('trims and collapses whitespace for ordinary headers', () => {
    expect(normalizeHeaderValue('link', '  <https://example.com>;   rel="next"\n')).toBe(
      '<https://example.com>; rel="next"',
    );
  });

  it('canonicalizes content-type case and spacing', () => {
    expect(normalizeHeaderValue('content-type', ' Text/HTML;  Charset = UTF-8 ')).toBe(
      'text/html;charset=utf-8',
    );
    expect(headerValuesEqual('content-type', 'Text/HTML; Charset=UTF-8', 'text/html;charset=utf-8')).toBe(true);
    expect(headerValuesEqual('content-type', 'text/html', 'application/json')).toBe(false);
  });

  it('sorts cache-control directives and drops empty parts', () => {
    expect(normalizeHeaderValue('cache-control', ' Max-Age=60, , Public ')).toBe('max-age=60, public');
    expect(headerValuesEqual('cache-control', 'Max-Age=60, public', 'public, max-age=60')).toBe(true);
  });

  it('sorts x-robots-tag values without case sensitivity', () => {
    expect(normalizeHeaderValue('x-robots-tag', ' noindex,  NOFOLLOW ')).toBe('nofollow, noindex');
    expect(headerValuesEqual('x-robots-tag', 'noindex, nofollow', 'nofollow, noindex')).toBe(true);
  });

  it('preserves CSP case and directive order while collapsing whitespace', () => {
    expect(normalizeHeaderValue('content-security-policy', " default-src 'self';  Script-Src   https://Example.com ")).toBe(
      "default-src 'self'; Script-Src https://Example.com",
    );
    expect(headerValuesEqual('content-security-policy', "default-src 'self'", "DEFAULT-SRC 'self'")).toBe(false);
  });

  it('lower-cases other headers only', () => {
    expect(normalizeHeaderValue('x-request-id', '  ABC-123  ')).toBe('abc-123');
    expect(headerValuesEqual('x-request-id', 'ABC-123', 'abc-123')).toBe(true);
  });
});
