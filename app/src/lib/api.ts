/**
 * Server-side API client — calls the Cloudflare Worker with the shared API_SECRET.
 * Never import this in client components.
 */
const API_BASE = process.env.API_BASE_URL!;
const API_SECRET = process.env.API_SECRET!;

export async function apiFetch(path: string, init: RequestInit = {}): Promise<Response> {
	const headers = new Headers(init.headers);
	headers.set('Authorization', `Bearer ${API_SECRET}`);
	headers.set('Content-Type', 'application/json');
	return fetch(`${API_BASE}${path}`, { ...init, headers });
}

/**
 * Public API client — used for auth endpoints that don't require the shared secret
 * (instructor/student login, since those validate their own credentials).
 * Safe to call from Server Actions.
 */
export async function publicApiFetch(path: string, init: RequestInit = {}): Promise<Response> {
	const headers = new Headers(init.headers);
	headers.set('Content-Type', 'application/json');
	return fetch(`${API_BASE}${path}`, { ...init, headers });
}
