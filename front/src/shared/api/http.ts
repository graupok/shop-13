const ORIGIN = (process.env.NEXT_PUBLIC_API_ORIGIN || '').replace(/\/$/, '');
// Prefer explicit NEXT_PUBLIC_API_ORIGIN for client-side requests (avoids depending on Next rewrites during dev)
const CLIENT_API_ORIGIN = typeof process !== 'undefined' ? (process.env.NEXT_PUBLIC_API_ORIGIN || '') : '';

// On the browser, prefer relative /api so Next.js can proxy requests (works in remote preview).
// Only use absolute CLIENT_API_ORIGIN when it's set to a non-localhost host (public API).
export const API_BASE = (typeof window !== 'undefined')
  ? ((CLIENT_API_ORIGIN && !CLIENT_API_ORIGIN.includes('localhost') && !CLIENT_API_ORIGIN.includes('127.0.0.1') && CLIENT_API_ORIGIN !== 'internal' && CLIENT_API_ORIGIN !== 'self') ? `${CLIENT_API_ORIGIN}/api` : '/api')
  : (ORIGIN && ORIGIN !== 'internal' && ORIGIN !== 'self' ? `${ORIGIN}/api` : '/api');

// Helpful developer warning: if NEXT_PUBLIC_API_ORIGIN points to localhost but the app is running on a
// non-localhost host (preview), proxying to localhost will fail. Surface a clear warning to help debugging.
if (typeof window !== 'undefined' && CLIENT_API_ORIGIN && CLIENT_API_ORIGIN.includes('localhost') && window.location.hostname !== 'localhost') {
  // eslint-disable-next-line no-console
  console.warn('[http] NEXT_PUBLIC_API_ORIGIN is set to a localhost address (%s) but the current host is %s. In remote previews this will be unreachable.\nSet NEXT_PUBLIC_API_ORIGIN to the public backend URL, or set it to "internal"/"self" and configure rewrites appropriately in next.config.mjs.', CLIENT_API_ORIGIN, window.location.hostname);
}

async function request(path: string, options: RequestInit = {}) {
  const headers: any = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  if (typeof window !== 'undefined') {
    let token = localStorage.getItem('ecommerce_auth_token') || localStorage.getItem('auth_token') || localStorage.getItem('admin-token');
    if (token) {
      try { const parsed = JSON.parse(token); if (typeof parsed === 'string') token = parsed; } catch {}
      token = token.replace(/^"+|"+$/g, '');
      headers['Authorization'] = `Bearer ${token}`;
    }
  }
  const url = `${API_BASE}${path}`;
  let res: Response;
  try {
    res = await fetch(url, { ...options, headers, cache: 'no-store', credentials: 'include' });
  } catch (err: any) {
    console.error('Network request failed:', url, err);
    throw new Error(`Network request failed to ${url}. Ensure backend is running and NEXT_PUBLIC_API_ORIGIN is correct. Original: ${err?.message || err}`);
  }

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    const msg = text || `HTTP ${res.status}`;
    console.error('API error', url, res.status, msg);
    throw new Error(msg);
  }
  const ct = res.headers.get('content-type') || '';
  if (ct.includes('application/json')) return res.json();
  return res.text();
}

export const http = {
  get: (p: string) => request(p),
  post: (p: string, body?: any) => request(p, { method: 'POST', body: body ? JSON.stringify(body) : undefined }),
  patch: (p: string, body?: any) => request(p, { method: 'PATCH', body: body ? JSON.stringify(body) : undefined }),
  delete: (p: string) => request(p, { method: 'DELETE' }),
};
