import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getLessons } from '@/lib/instructor-api';
import { getCurrentUser } from '@/lib/user';

export const instant = false;

export default async function LessonsPage() {
	const user = await getCurrentUser();
	if (!user || user.type !== 'instructor') redirect('/login/instructor');

	const lessons = await getLessons();

	return (
		<main className="min-h-screen bg-white dark:bg-black px-6 py-10">
			<div className="max-w-2xl mx-auto">
				<div className="flex items-center justify-between mb-8">
					<div>
						<Link href="/instructor" className="text-sm text-black dark:text-white opacity-50 hover:opacity-100 mb-1 block">← Dashboard</Link>
						<h1 className="text-2xl font-semibold text-black dark:text-white tracking-tight">Lessons</h1>
					</div>
					<Link href="/instructor/lessons/new" className="bg-black dark:bg-white text-white dark:text-black px-4 py-2 text-sm font-medium">Create lesson</Link>
				</div>

				{lessons.length === 0 ? (
					<p className="text-sm text-black dark:text-white opacity-50">No lessons yet. Create a draft to start building the library.</p>
				) : (
					<ul className="divide-y divide-black/10 dark:divide-white/10">
						{lessons.map((lesson) => (
							<li key={lesson.id}>
								<Link href={`/instructor/lessons/${lesson.id}`} className="flex items-center justify-between gap-4 py-4 text-black dark:text-white hover:opacity-70">
									<span className="min-w-0">
										<span className="block font-medium">{lesson.title}</span>
										<span className="block text-sm opacity-50 mt-1">{lesson.level.label}</span>
									</span>
									<span className="shrink-0 text-xs uppercase tracking-widest opacity-50">{lesson.isPublished ? 'Published' : 'Draft'}</span>
								</Link>
							</li>
						))}
					</ul>
				)}
			</div>
		</main>
	);
}
