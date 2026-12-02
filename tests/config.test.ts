import { describe, expect, it } from 'vitest';
import { readPublicSupabaseConfig } from '../src/lib/config';

describe('public Supabase configuration', () => {
  it('fails closed when configuration is missing', () => {
    expect(readPublicSupabaseConfig({})).toEqual({ configured: false });
  });
  it.each([
    'http://example.supabase.co',
    'not-a-url',
    'https://user:secret@example.supabase.co',
    'https://example.supabase.co/path',
    'https://example.supabase.co?password=secret',
    'https://example.supabase.co#secret',
  ])(
    'rejects invalid or credential-bearing URLs without echoing values: %s',
    (url) => {
      expect(readPublicSupabaseConfig({ url, anonKey: 'sensitive' })).toEqual({
        configured: false,
      });
    },
  );
  it('accepts a trimmed HTTPS origin and public key', () => {
    expect(
      readPublicSupabaseConfig({
        url: ' https://example.supabase.co/ ',
        anonKey: ' public-key ',
      }),
    ).toEqual({
      configured: true,
      url: 'https://example.supabase.co',
      anonKey: 'public-key',
    });
  });
  it('rejects blank keys', () => {
    expect(
      readPublicSupabaseConfig({
        url: 'https://example.supabase.co',
        anonKey: ' ',
      }),
    ).toEqual({ configured: false });
  });
});
