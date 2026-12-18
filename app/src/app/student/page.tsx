import { getCurrentUser } from '@/lib/user';
import { redirect } from 'next/navigation';
import { logout } from '@/actions/auth';
import { getStudentLessons } from '@/lib/instructor-api';
import Link from 'next/link';

export const instant = false;

export default async function StudentDashboard() {
	const user = await getCurrentUser();
	if (!user || user.type !== 'student') redirect('/login/student');
	const lessons = await getStudentLessons();

	return (
		<main className="min-h-screen bg-white dark:bg-black px-6 py-10">
			<div className="max-w-2xl mx-auto">
				<div className="flex items-center justify-between mb-10">
					<h1 className="text-2xl font-semibold text-black dark:text-white tracking-tight">
						My Lessons
					</h1>
					<form action={logout}>
						<button
							type="submit"
							className="text-sm text-black dark:text-white underline underline-offset-2"
						>
							Sign out
						</button>
					</form>
				</div>
				<p className="text-black dark:text-white opacity-60 mb-8">Welcome, {user.firstName}.</p>
				{lessons.length === 0 ? (
					<p className="text-sm text-black dark:text-white opacity-50">Completed lessons will appear here.</p>
				) : (
					<ul className="divide-y divide-black/10 dark:divide-white/10">
						{lessons.map((lesson) => (
							<li key={lesson.id}>
								<Link href={`/student/lessons/${lesson.id}`} className="block py-4 text-black dark:text-white hover:opacity-70">
									<span className="block font-medium">{lesson.title}</span>
									<span className="block text-sm opacity-50 mt-1">{lesson.levelLabel} · Completed {lesson.completedAt.slice(0, 10)}</span>
								</Link>
							</li>
						))}
					</ul>
				)}
			</div>
		</main>
	);
}
