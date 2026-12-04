import { describe, expect, it } from 'vitest';
import { DEFAULT_USER_AGENT } from '../../src/fetcher/user-agent.js';

describe('DEFAULT_USER_AGENT', () => {
  it('links to the public project repository', () => {
    expect(DEFAULT_USER_AGENT).toContain('https://github.com/AIKitLLC/cf-migration-toolkit-public');
  });
});
