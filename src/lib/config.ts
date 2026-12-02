type SupabaseConfig =
  { configured: false } | { configured: true; url: string; anonKey: string };

/** Validates only public configuration. Never pass service-role keys here. */
export function readPublicSupabaseConfig(input: {
  url?: string;
  anonKey?: string;
}): SupabaseConfig {
  const anonKey = input.anonKey?.trim();
  if (!input.url?.trim() || !anonKey) return { configured: false };
  try {
    const url = new URL(input.url.trim());
    if (
      url.protocol !== 'https:' ||
      url.username ||
      url.password ||
      url.search ||
      url.hash ||
      url.pathname !== '/'
    )
      return { configured: false };
    return { configured: true, url: url.origin, anonKey };
  } catch {
    return { configured: false };
  }
}
