/**
 * Instructor API helpers — called from Server Components and Server Actions.
 * Uses the auth cookie token to identify the instructor.
 */
import { getAuthToken } from './session';

const API_BASE = process.env.API_BASE_URL!;

async function authedFetch(path: string, init: RequestInit = {}): Promise<Response> {
	const token = await getAuthToken();
	const headers = new Headers(init.headers);
	headers.set('Authorization', `Bearer ${token}`);
	headers.set('Content-Type', 'application/json');
	return fetch(`${API_BASE}${path}`, { ...init, headers, cache: 'no-store' });
}

export type Level = { id: number; code: string; label: string; description: string };
export type Student = {
	id: number;
	firstName: string;
	accessCode: string;
	level: { id: number; code: string; label: string };
	isActive: boolean;
	whatsappNumber: string | null;
	class: { id: number; name: string } | null;
	createdAt: string;
};
export type ClassSummary = { id: number; name: string; studentCount: number; createdAt: string };
export type ClassDetails = {
	id: number;
	name: string;
	createdAt: string;
	students: Array<{ id: number; firstName: string; level: { code: string; label: string } }>;
};
export type Lesson = {
	id: number;
	title: string;
	level: { id: number; code: string; label: string };
	sortOrder: number | null;
	readingPassage: string;
	vocabulary: unknown[];
	pronunciation: unknown[];
	etymology: unknown[];
	grammar: unknown[];
	comprehension: unknown[];
	prerequisites: unknown[];
	metadata: unknown;
	isPublished: boolean;
	createdAt: string;
	updatedAt: string;
};
export type SessionDetails = {
	token: string;
	status: 'preparing' | 'active' | 'ended';
	class: { id: number; name: string };
	lesson: {
		id: number;
		title: string;
		readingPassage: string | null;
		vocabulary: unknown[];
		pronunciation: unknown[];
		etymology: unknown[];
		grammar: unknown[];
		comprehension: unknown[];
	} | null;
	currentReaderId: number | null;
	startedAt?: string | null;
	endedAt?: string | null;
	completedAt?: string | null;
	isCompleted?: boolean;
	levelWarning?: boolean;
	participants: Array<{
		studentId: number;
		firstName: string;
		level: { code: string; label: string };
		attendance: 'present' | 'absent';
		isConnected: boolean;
	}>;
};
export type StudentLessonSummary = { id: number; title: string; levelLabel: string; completedAt: string };
export type StudentLesson = StudentLessonSummary & {
	readingPassage: string;
	vocabulary: unknown[];
	pronunciation: unknown[];
	etymology: unknown[];
	grammar: unknown[];
	comprehension: unknown[];
};

export async function getLevels(): Promise<Level[]> {
	const res = await authedFetch('/levels');
	if (!res.ok) return [];
	const { levels } = await res.json();
	return levels;
}

export async function getStudents(): Promise<Student[]> {
	const res = await authedFetch('/students');
	if (!res.ok) return [];
	const { students } = await res.json();
	return students;
}

export async function getStudent(id: number): Promise<Student | null> {
	const res = await authedFetch(`/students/${id}`);
	if (!res.ok) return null;
	const { student } = await res.json();
	return student;
}

export async function getClasses(): Promise<ClassSummary[]> {
	const res = await authedFetch('/classes');
	if (!res.ok) return [];
	const { classes } = await res.json();
	return classes;
}

export async function getClass(id: number): Promise<ClassDetails | null> {
	const res = await authedFetch(`/classes/${id}`);
	if (!res.ok) return null;
	const { class: classDetails } = await res.json();
	return classDetails;
}

export async function getLessons(): Promise<Lesson[]> {
	const res = await authedFetch('/lessons');
	if (!res.ok) return [];
	const { lessons } = await res.json();
	return lessons;
}

export async function getLesson(id: number): Promise<Lesson | null> {
	const res = await authedFetch(`/lessons/${id}`);
	if (!res.ok) return null;
	const { lesson } = await res.json();
	return lesson;
}

export async function getInstructorSession(token: string): Promise<SessionDetails | null> {
	const res = await authedFetch(`/sessions/${encodeURIComponent(token)}`);
	if (!res.ok) return null;
	const { session } = await res.json();
	return session;
}

export async function getStudentSession(token: string): Promise<{ session?: SessionDetails; error?: string }> {
	const res = await authedFetch(`/student/sessions/${encodeURIComponent(token)}`);
	const body = await res.json().catch(() => ({})) as { session?: SessionDetails; error?: string };
	return body;
}

export async function getStudentLessons(): Promise<StudentLessonSummary[]> {
	const res = await authedFetch('/student/lessons');
	if (!res.ok) return [];
	const { lessons } = await res.json();
	return lessons;
}

export async function getStudentLesson(id: number): Promise<StudentLesson | null> {
	const res = await authedFetch(`/student/lessons/${id}`);
	if (!res.ok) return null;
	const { lesson } = await res.json();
	return lesson;
}
