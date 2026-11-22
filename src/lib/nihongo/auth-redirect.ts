/** Only same-origin absolute paths may be used as post-authentication redirects. */
export function safeAuthRedirect(next: string | null, fallback = '/learn'): string {
  if (!next || !next.startsWith('/') || next.startsWith('//') || next.includes('\\') || /[\u0000-\u001f\u007f]/.test(next)) {
    return fallback;
  }
  try {
    const destination = new URL(next, 'https://nihongo.invalid');
    if (destination.origin !== 'https://nihongo.invalid') return fallback;
    return destination.pathname + destination.search + destination.hash;
  } catch {
    return fallback;
  }
}
