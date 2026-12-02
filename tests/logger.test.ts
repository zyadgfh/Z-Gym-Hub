import { describe, expect, it } from 'vitest';
import { serializeOperationalEvent } from '../src/lib/logger';

describe('allowlisted operational logs', () => {
  it('keeps only known operational metadata, even with runtime extra fields', () => {
    const metadata = {
      status: 'ok',
      durationMs: 12,
      password: 'secret',
      phone: '01000000000',
      authorization: 'Bearer token',
      error: new Error('private'),
    };
    const result = serializeOperationalEvent('application_ready', metadata);
    expect(JSON.parse(result)).toEqual({
      event: 'application_ready',
      status: 'ok',
      durationMs: 12,
    });
    expect(result).not.toMatch(/secret|01000000000|Bearer|private/);
  });
  it('does not trust arbitrary status text or invalid duration values', () => {
    expect(
      JSON.parse(
        serializeOperationalEvent('configuration_missing', {
          status: 'private data',
          durationMs: -1,
        }),
      ),
    ).toEqual({ event: 'configuration_missing' });
    expect(
      JSON.parse(
        serializeOperationalEvent('application_ready', {
          durationMs: Infinity,
        }),
      ),
    ).toEqual({ event: 'application_ready' });
  });
  it('fails closed for unknown events at runtime', () => {
    // @ts-expect-error Deliberately exercise untrusted JavaScript callers.
    expect(() => serializeOperationalEvent('token=secret')).toThrow(
      'Unknown operational event',
    );
  });
});
