'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { getAuthToken } from '@/lib/session';

const API_BASE = process.env.API_BASE_URL!;

async function authedFetch(path: string, init: RequestInit = {}): Promise<Response> {
	const token = await getAuthToken();
	const headers = new Headers(init.headers);
	headers.set('Authorization', `Bearer ${token}`);
	headers.set('Content-Type', 'application/json');
	return fetch(`${API_BASE}${path}`, { ...init, headers });
}

export type ActionResult = { error?: string; accessCode?: string };

export async function createStudent(
	_prev: ActionResult | null,
	formData: FormData
): Promise<ActionResult> {
	const firstName = formData.get('firstName')?.toString().trim() ?? '';
	const levelId = Number(formData.get('levelId'));
	const whatsappNumber = formData.get('whatsappNumber')?.toString().trim() || null;

	if (!firstName) return { error: 'Name is required.' };
	if (!levelId) return { error: 'Level is required.' };

	const res = await authedFetch('/students', {
		method: 'POST',
		body: JSON.stringify({ firstName, levelId, whatsappNumber }),
	});

	if (!res.ok) {
		const body = await res.json().catch(() => ({})) as { error?: string };
		return { error: body.error ?? 'Failed to create student.' };
	}

	const { accessCode } = await res.json();
	revalidatePath('/instructor/students');
	return { accessCode };
}

export async function updateStudentName(
	_prev: ActionResult | null,
	formData: FormData
): Promise<ActionResult> {
	const id = formData.get('id')?.toString() ?? '';
	const firstName = formData.get('firstName')?.toString().trim() ?? '';

	if (!firstName) return { error: 'Name is required.' };

	const res = await authedFetch(`/students/${id}/name`, {
		method: 'PATCH',
		body: JSON.stringify({ firstName }),
	});

	if (!res.ok) {
		const body = await res.json().catch(() => ({})) as { error?: string };
		return { error: body.error ?? 'Failed to update name.' };
	}

	revalidatePath('/instructor/students');
	revalidatePath(`/instructor/students/${id}`);
	return {};
}

export async function updateStudentLevel(formData: FormData): Promise<void> {
	const id = formData.get('id')?.toString() ?? '';
	const levelId = Number(formData.get('levelId'));
	if (!id || !levelId) redirect(`/instructor/students/${id}?error=Choose%20a%20level`);

	const res = await authedFetch(`/students/${id}/level`, {
		method: 'PATCH',
		body: JSON.stringify({ levelId }),
	});

	if (!res.ok) {
		const body = await res.json().catch(() => ({})) as { error?: string };
		redirect(`/instructor/students/${id}?error=${encodeURIComponent(body.error ?? 'Could not update level')}`);
	}

	revalidatePath('/instructor/students');
	revalidatePath(`/instructor/students/${id}`);
	redirect(`/instructor/students/${id}`);
}

export async function archiveStudent(
	_prev: ActionResult | null,
	formData: FormData
): Promise<ActionResult> {
	const id = formData.get('id')?.toString() ?? '';

	const res = await authedFetch(`/students/${id}/archive`, { method: 'POST' });

	if (!res.ok) {
		const body = await res.json().catch(() => ({})) as { error?: string };
		return { error: body.error ?? 'Failed to archive student.' };
	}

	revalidatePath('/instructor/students');
	revalidatePath(`/instructor/students/${id}`);
	return {};
}

export async function resetStudentCode(
	_prev: ActionResult | null,
	formData: FormData
): Promise<ActionResult> {
	const id = formData.get('id')?.toString() ?? '';

	const res = await authedFetch(`/students/${id}/reset-code`, { method: 'POST' });

	if (!res.ok) {
		const body = await res.json().catch(() => ({})) as { error?: string };
		return { error: body.error ?? 'Failed to reset code.' };
	}

	const { accessCode } = await res.json();
	revalidatePath('/instructor/students');
	revalidatePath(`/instructor/students/${id}`);
	return { accessCode };
}
