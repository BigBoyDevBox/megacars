// Where the game server lives. The web build talks to its own origin (the
// default, VITE_SERVER_ORIGIN unset), exactly as before. A native build
// (Electron / Android) can be pointed at a server by building with
// VITE_SERVER_ORIGIN=https://example.org: every /api/... request, the game
// WebSocket and the share/invite links then go there, while static files
// (music, workers, vendor) stay same-origin. Without it, a native build is
// offline: those features fail the same graceful way the web game does.

/** The server origin without a trailing slash ('' = this origin). */
function origin(): string {
  return (import.meta.env.VITE_SERVER_ORIGIN ?? '').replace(/\/+$/, '');
}

/** An `/api/...` path, on the configured server when there is one. */
export function apiUrl(path: string): string {
  const o = origin();
  return o ? o + path : path;
}

/** The game WebSocket URL (`/ws` on the configured server, else this host). */
export function wsUrl(): string {
  const o = origin();
  if (o) return `${o.replace(/^http/, 'ws')}/ws`;
  const proto = location.protocol === 'https:' ? 'wss' : 'ws';
  return `${proto}://${location.host}/ws`;
}

/** The origin for share and invite links (the server's when one is set). */
export function shareOrigin(): string {
  return origin() || location.origin;
}
