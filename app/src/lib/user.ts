/**
 * Resolves the current user from the auth cookie by calling /auth/me on the Worker.
 * Returns null if unauthenticated or the token is expired.
 */
import { getAuthToken } from './session';

const API_BASE = process.env.API_BASE_URL!;

export type InstructorUser = { type: 'instructor'; id: number; email: string; name: string };
export type StudentUser = { type: 'student'; id: number; firstName: string; levelCode: string };
export type CurrentUser = InstructorUser | StudentUser;

export async function getCurrentUser(): Promise<CurrentUser | null> {
	const token = await getAuthToken();
	if (!token) return null;

	try {
		const res = await fetch(`${API_BASE}/auth/me`, {
			headers: { Authorization: `Bearer ${token}` },
			cache: 'no-store',
		});
		if (!res.ok) return null;
		const { user } = await res.json();
		return user as CurrentUser;
	} catch {
		return null;
	}
}
