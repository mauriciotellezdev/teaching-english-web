'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { getAuthToken } from '@/lib/session';

const API_BASE = process.env.API_BASE_URL!;
const JSON_FIELDS = ['vocabulary', 'pronunciation', 'etymology', 'grammar', 'comprehension'] as const;

async function lessonApi(path: string, method: string, body?: unknown) {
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

function getStructuredContent(formData: FormData): Record<string, unknown[]> | string {
	const result: Record<string, unknown[]> = {};
	for (const field of JSON_FIELDS) {
		const value = formData.get(field)?.toString().trim() || '[]';
		try {
			const parsed: unknown = JSON.parse(value);
			if (!Array.isArray(parsed)) return `${field} must be a JSON array`;
			result[field] = parsed;
		} catch {
			return `${field} must contain valid JSON`;
		}
	}
	return result;
}

function lessonPayload(formData: FormData) {
	const title = formData.get('title')?.toString().trim() ?? '';
	const levelId = Number(formData.get('levelId'));
	const readingPassage = formData.get('readingPassage')?.toString().trim() ?? '';
	if (!title) return { error: 'Lesson title is required' };
	if (!levelId) return { error: 'Choose a level' };
	if (!readingPassage) return { error: 'Reading passage is required' };
	const content = getStructuredContent(formData);
	if (typeof content === 'string') return { error: content };
	return { payload: { title, levelId, readingPassage, ...content } };
}

export async function createLesson(formData: FormData): Promise<void> {
	const result = lessonPayload(formData);
	if ('error' in result) redirect(`/instructor/lessons/new?error=${encodeURIComponent(result.error ?? 'Invalid lesson')}`);

	const res = await lessonApi('/lessons', 'POST', result.payload);
	if (!res.ok) {
		const body = await res.json().catch(() => ({})) as { error?: string };
		redirect(`/instructor/lessons/new?error=${encodeURIComponent(body.error ?? 'Could not create lesson')}`);
	}
	const { lesson } = await res.json();
	revalidatePath('/instructor/lessons');
	redirect(`/instructor/lessons/${lesson.id}`);
}

export async function updateLesson(formData: FormData): Promise<void> {
	const id = formData.get('lessonId')?.toString() ?? '';
	const result = lessonPayload(formData);
	if ('error' in result) redirect(`/instructor/lessons/${id}?error=${encodeURIComponent(result.error ?? 'Invalid lesson')}`);

	const res = await lessonApi(`/lessons/${id}`, 'PATCH', result.payload);
	if (!res.ok) {
		const body = await res.json().catch(() => ({})) as { error?: string };
		redirect(`/instructor/lessons/${id}?error=${encodeURIComponent(body.error ?? 'Could not save lesson')}`);
	}
	revalidatePath('/instructor/lessons');
	revalidatePath(`/instructor/lessons/${id}`);
	redirect(`/instructor/lessons/${id}`);
}

export async function setLessonPublished(formData: FormData): Promise<void> {
	const id = formData.get('lessonId')?.toString() ?? '';
	const isPublished = formData.get('isPublished') === 'true';
	const res = await lessonApi(`/lessons/${id}`, 'PATCH', { isPublished });
	if (!res.ok) {
		const body = await res.json().catch(() => ({})) as { error?: string };
		redirect(`/instructor/lessons/${id}?error=${encodeURIComponent(body.error ?? 'Could not update lesson status')}`);
	}
	revalidatePath('/instructor/lessons');
	revalidatePath(`/instructor/lessons/${id}`);
	redirect(`/instructor/lessons/${id}`);
}
