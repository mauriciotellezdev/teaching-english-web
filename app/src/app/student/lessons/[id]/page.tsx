import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { logout } from '@/actions/auth';
import { getStudentLesson } from '@/lib/instructor-api';
import { getCurrentUser } from '@/lib/user';

export const instant = false;

const CONTENT_SECTIONS = [
	['Vocabulary', 'vocabulary'],
	['Pronunciation', 'pronunciation'],
	['Word origins', 'etymology'],
	['Grammar', 'grammar'],
	['Questions', 'comprehension'],
] as const;

export default async function CompletedLessonPage({
	params,
}: {
	params: Promise<{ id: string }>;
}) {
	const { id } = await params;
	const user = await getCurrentUser();
	if (!user || user.type !== 'student') redirect('/login/student');
	const lessonId = Number(id);
	if (!Number.isInteger(lessonId) || lessonId < 1) notFound();
	const lesson = await getStudentLesson(lessonId);
	if (!lesson) notFound();

	return (
		<main className="min-h-screen bg-white dark:bg-black px-6 py-8">
			<div className="max-w-2xl mx-auto">
				<header className="flex items-start justify-between gap-4 mb-8">
					<div>
						<Link href="/student" className="text-sm text-black dark:text-white opacity-50 hover:opacity-100 mb-2 block">← My Lessons</Link>
						<p className="text-xs uppercase tracking-widest text-black dark:text-white opacity-40 mb-2">{lesson.levelLabel}</p>
						<h1 className="text-2xl font-semibold text-black dark:text-white tracking-tight">{lesson.title}</h1>
					</div>
					<form action={logout}>
						<button className="text-sm text-black dark:text-white underline underline-offset-2">Sign out</button>
					</form>
				</header>

				<article className="max-w-prose text-black dark:text-white">
					{lesson.readingPassage.split(/\n\s*\n/).map((paragraph, index) => (
						<p key={index} className="text-lg leading-8 mb-5">{paragraph}</p>
					))}
				</article>

				<div className="max-w-prose text-black dark:text-white space-y-8 mt-10">
					{CONTENT_SECTIONS.map(([heading, key]) => {
						const entries = lesson[key];
						if (entries.length === 0) return null;
						return (
							<section key={key}>
								<h2 className="text-base font-semibold mb-3">{heading}</h2>
								<ul className="space-y-3">
									{entries.map((entry, index) => (
										<li key={index} className="text-base leading-7">{typeof entry === 'string' ? entry : JSON.stringify(entry)}</li>
									))}
								</ul>
							</section>
						);
					})}
				</div>
			</div>
		</main>
	);
}
