'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { getAuthToken } from '@/lib/session';

const API_BASE = process.env.API_BASE_URL!;

async function classApi(path: string, method: string, body?: unknown) {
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

function errorMessage(body: { error?: string }, fallback: string) {
	return encodeURIComponent(body.error ?? fallback);
}

export async function createClass(formData: FormData): Promise<void> {
	const name = formData.get('name')?.toString().trim() ?? '';
	if (!name) redirect('/instructor/classes?error=Class%20name%20is%20required');

	const res = await classApi('/classes', 'POST', { name });
	if (!res.ok) {
		const body = await res.json().catch(() => ({})) as { error?: string };
		redirect(`/instructor/classes?error=${errorMessage(body, 'Could not create class')}`);
	}

	revalidatePath('/instructor/classes');
	redirect('/instructor/classes');
}

export async function renameClass(formData: FormData): Promise<void> {
	const id = formData.get('classId')?.toString() ?? '';
	const name = formData.get('name')?.toString().trim() ?? '';
	if (!id || !name) redirect(`/instructor/classes/${id}?error=Class%20name%20is%20required`);

	const res = await classApi(`/classes/${id}`, 'PATCH', { name });
	if (!res.ok) {
		const body = await res.json().catch(() => ({})) as { error?: string };
		redirect(`/instructor/classes/${id}?error=${errorMessage(body, 'Could not rename class')}`);
	}

	revalidatePath('/instructor/classes');
	revalidatePath(`/instructor/classes/${id}`);
	redirect(`/instructor/classes/${id}`);
}

export async function assignStudentToClass(formData: FormData): Promise<void> {
	const id = formData.get('classId')?.toString() ?? '';
	const studentId = Number(formData.get('studentId'));
	if (!id || !studentId) redirect(`/instructor/classes/${id}?error=Choose%20a%20student`);

	const res = await classApi(`/classes/${id}/students`, 'POST', { studentId });
	if (!res.ok) {
		const body = await res.json().catch(() => ({})) as { error?: string };
		redirect(`/instructor/classes/${id}?error=${errorMessage(body, 'Could not assign student')}`);
	}

	revalidatePath('/instructor/classes');
	revalidatePath(`/instructor/classes/${id}`);
	revalidatePath('/instructor/students');
	redirect(`/instructor/classes/${id}`);
}

export async function removeStudentFromClass(formData: FormData): Promise<void> {
	const id = formData.get('classId')?.toString() ?? '';
	const studentId = formData.get('studentId')?.toString() ?? '';
	if (!id || !studentId) redirect(`/instructor/classes/${id}`);

	const res = await classApi(`/classes/${id}/students/${studentId}`, 'DELETE');
	if (!res.ok) {
		const body = await res.json().catch(() => ({})) as { error?: string };
		redirect(`/instructor/classes/${id}?error=${errorMessage(body, 'Could not remove student')}`);
	}

	revalidatePath('/instructor/classes');
	revalidatePath(`/instructor/classes/${id}`);
	revalidatePath('/instructor/students');
	redirect(`/instructor/classes/${id}`);
}
