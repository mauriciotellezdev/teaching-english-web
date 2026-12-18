'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { getAuthToken } from '@/lib/session';

const API_BASE = process.env.API_BASE_URL!;

async function sessionApi(path: string, method: string, body?: unknown) {
	const token = await getAuthToken();
	return fetch(`${API_BASE}${path}`, {
		method,
		headers: {
			Authorization: `Bearer ${token}`,
			'Content-Type': 'application/json',
		},
		body: body === undefined ? undefined : JSON.stringify(body),
		cache: 'no-store',
	});
}

function sessionError(path: string, body: { error?: string }, fallback: string): never {
	redirect(`${path}?error=${encodeURIComponent(body.error ?? fallback)}`);
}

export async function createSession(formData: FormData): Promise<void> {
	const classId = Number(formData.get('classId'));
	const lessonId = Number(formData.get('lessonId'));
	const studentIds = formData.getAll('studentIds').map((id) => Number(id)).filter(Number.isInteger);
	if (!classId || !lessonId || studentIds.length === 0) {
		redirect(`/instructor/sessions/new?classId=${classId || ''}&error=${encodeURIComponent('Choose a lesson and at least one present student')}`);
	}

	const res = await sessionApi('/sessions', 'POST', { classId, lessonId, studentIds });
	if (!res.ok) {
		const body = await res.json().catch(() => ({})) as { error?: string };
		sessionError(`/instructor/sessions/new?classId=${classId}`, body, 'Could not prepare session');
	}
	const body = await res.json() as { token: string; levelWarning: boolean };
	revalidatePath(`/instructor/classes/${classId}`);
	redirect(`/instructor/sessions/${body.token}${body.levelWarning ? '?levelWarning=1' : ''}`);
}

async function updateSession(formData: FormData, payload: Record<string, unknown>): Promise<void> {
	const token = formData.get('token')?.toString() ?? '';
	const path = `/instructor/sessions/${token}`;
	const res = await sessionApi(`/sessions/${encodeURIComponent(token)}`, 'PATCH', payload);
	if (!res.ok) {
		const body = await res.json().catch(() => ({})) as { error?: string };
		sessionError(path, body, 'Could not update session');
	}
	revalidatePath(path);
	redirect(path);
}

export async function startSession(formData: FormData): Promise<void> {
	return updateSession(formData, { status: 'active' });
}

export async function endSession(formData: FormData): Promise<void> {
	return updateSession(formData, { status: 'ended' });
}

export async function setCurrentReader(formData: FormData): Promise<void> {
	const currentReaderId = Number(formData.get('currentReaderId'));
	if (!currentReaderId) redirect(`/instructor/sessions/${formData.get('token')}?error=Choose%20a%20reader`);
	return updateSession(formData, { currentReaderId });
}

export async function setSessionLesson(formData: FormData): Promise<void> {
	const lessonId = Number(formData.get('lessonId'));
	if (!lessonId) redirect(`/instructor/sessions/${formData.get('token')}?error=Choose%20a%20lesson`);
	return updateSession(formData, { lessonId });
}

export async function completeSessionLesson(formData: FormData): Promise<void> {
	const token = formData.get('token')?.toString() ?? '';
	const path = `/instructor/sessions/${token}`;
	const res = await sessionApi(`/sessions/${encodeURIComponent(token)}/complete`, 'POST');
	if (!res.ok) {
		const body = await res.json().catch(() => ({})) as { error?: string };
		sessionError(path, body, 'Could not record lesson completion');
	}
	revalidatePath(path);
	redirect(`${path}?completed=1`);
}
