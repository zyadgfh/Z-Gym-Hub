const operationalEvents = [
  'application_ready',
  'configuration_missing',
] as const;
type OperationalEvent = (typeof operationalEvents)[number];

/** Allowlist rather than redact: unknown fields and raw errors never reach the log. */
export function serializeOperationalEvent(
  event: OperationalEvent,
  metadata: { status?: string; durationMs?: number } = {},
): string {
  if (!operationalEvents.includes(event))
    throw new Error('Unknown operational event');
  const status =
    metadata.status === 'ok' || metadata.status === 'error'
      ? metadata.status
      : undefined;
  const durationMs =
    typeof metadata.durationMs === 'number' &&
    Number.isFinite(metadata.durationMs) &&
    metadata.durationMs >= 0
      ? metadata.durationMs
      : undefined;
  return JSON.stringify({ event, status, durationMs });
}
