import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { isOwnerCode, hasOwnerPass } from '../../public/aeron/owner-pass.mjs';

const code = process.env.AERON_OWNER_CODE;
describe('Owner lifetime pass', () => {
  it.skipIf(!code)('accepts the owner code', async () => { expect(await isOwnerCode(code)).toBe(true); });
  it('rejects a wrong code', async () => { expect(await isOwnerCode('AERON-0000-0000')).toBe(false); });
  it('does not grant a pass without a stored lifetime record', () => {
    expect(hasOwnerPass({ getItem: () => null })).toBe(false);
  });
  it('never ships the plain code in the app', () => {
    if (code) expect(readFileSync('public/aeron/owner-pass.mjs', 'utf8')).not.toContain(code);
  });
});
