'use server';

import { redirect } from 'next/navigation';
import { setAuthToken, clearAuthToken, getAuthToken } from '@/lib/session';
import { publicApiFetch } from '@/lib/api';

export async function instructorLogin(
	_prev: { error?: string } | null,
	formData: FormData
): Promise<{ error?: string }> {
	const email = formData.get('email')?.toString().trim() ?? '';
	const password = formData.get('password')?.toString() ?? '';

	if (!email || !password) return { error: 'Email and password are required.' };

	const res = await publicApiFetch('/auth/instructor/login', {
		method: 'POST',
		body: JSON.stringify({ email, password }),
	});

	if (!res.ok) {
		const body = await res.json().catch(() => ({}));
		return { error: (body as { error?: string }).error ?? 'Login failed.' };
	}

	const { token } = await res.json();
	await setAuthToken(token);
	redirect('/instructor');
}

export async function studentLogin(
	_prev: { error?: string } | null,
	formData: FormData
): Promise<{ error?: string }> {
	const firstName = formData.get('firstName')?.toString().trim() ?? '';
	const accessCode = formData.get('accessCode')?.toString().trim() ?? '';
	const redirectTo = formData.get('redirectTo')?.toString() ?? '/student';

	if (!firstName || !accessCode) return { error: 'Name and access code are required.' };

	const res = await publicApiFetch('/auth/student/login', {
		method: 'POST',
		body: JSON.stringify({ firstName, accessCode }),
	});

	if (!res.ok) {
		const body = await res.json().catch(() => ({}));
		return { error: (body as { error?: string }).error ?? 'Login failed.' };
	}

	const { token } = await res.json();
	await setAuthToken(token);
	redirect(redirectTo);
}

export async function logout(): Promise<void> {
	const token = await getAuthToken();
	if (token) {
		// Best-effort server-side token invalidation
		await publicApiFetch('/auth/logout', {
			method: 'POST',
			headers: { Authorization: `Bearer ${token}` },
		}).catch(() => {});
	}
	await clearAuthToken();
	redirect('/');
}
