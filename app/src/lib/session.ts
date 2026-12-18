/**
 * Server-side session helpers — read/write the auth cookie.
 * Uses Next.js 16 async cookies() API.
 */
import { cookies } from 'next/headers';

const COOKIE_NAME = 'auth_token';
const COOKIE_OPTIONS = {
	httpOnly: true,
	secure: process.env.NODE_ENV === 'production',
	sameSite: 'lax' as const,
	path: '/',
	maxAge: 60 * 60 * 24 * 30, // 30 days
};

export async function getAuthToken(): Promise<string | null> {
	const jar = await cookies();
	return jar.get(COOKIE_NAME)?.value ?? null;
}

export async function setAuthToken(token: string): Promise<void> {
	const jar = await cookies();
	jar.set(COOKIE_NAME, token, COOKIE_OPTIONS);
}

export async function clearAuthToken(): Promise<void> {
	const jar = await cookies();
	jar.delete(COOKIE_NAME);
}
