import { describe, expect, it } from 'vitest';
import { validateConfig } from '../src/validator.js';

describe('configuration input validation', () => {
  it('requires text and ignores padding when checking minimum length', () => {
    expect(validateConfig(null)).toMatch(/required/);
    expect(validateConfig({})).toMatch(/string/);
    expect(validateConfig('     short     ')).toMatch(/short/);
  });
  it('enforces the configured size boundary', () => {
    expect(validateConfig('x'.repeat(500000))).toBeNull();
    expect(validateConfig('x'.repeat(500001))).toMatch(/limit/);
  });
  it('accepts a plain export and rejects embedded script markup', () => {
    expect(validateConfig('/system identity\nset name=example')).toBeNull();
    expect(validateConfig('<script>example</script>')).toMatch(/Invalid/);
  });
});
