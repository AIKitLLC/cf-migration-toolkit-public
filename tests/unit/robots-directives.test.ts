import { describe, expect, it } from 'vitest';
import { impliesNoindex, robotTokens, robotsChangeSeverity } from '../../src/headers/robots-directives.js';

describe('robotTokens', () => {
  it.each([null, ''])('returns an empty set for %j', (value) => {
    expect(robotTokens(value)).toEqual(new Set());
  });

  it('lowercases comma-separated directives', () => {
    expect(robotTokens('NoIndex, NoFollow')).toEqual(new Set(['noindex', 'nofollow']));
  });

  it('deduplicates tokens and ignores repeated separators', () => {
    expect(robotTokens(',, NoIndex,\tNoFollow  noindex,\n')).toEqual(new Set(['noindex', 'nofollow']));
  });
});

describe('impliesNoindex', () => {
  it.each(['NOINDEX, FOLLOW', 'follow NoNe'])('recognizes %s among other directives', (value) => {
    expect(impliesNoindex(value)).toBe(true);
  });

  it.each(['index, follow', 'nofollow', 'noindexing', null])('does not block indexing for %j', (value) => {
    expect(impliesNoindex(value)).toBe(false);
  });
});

describe('robotsChangeSeverity', () => {
  it.each(['noindex', 'none'])('treats adding or removing %s as an error', (directive) => {
    expect(robotsChangeSeverity('index', directive)).toBe('error');
    expect(robotsChangeSeverity(directive, 'index')).toBe('error');
  });

  it('reports a warning when neither side blocks indexing', () => {
    expect(robotsChangeSeverity('index, follow', 'nofollow')).toBe('warning');
    expect(robotsChangeSeverity(null, null)).toBe('warning');
  });
});
