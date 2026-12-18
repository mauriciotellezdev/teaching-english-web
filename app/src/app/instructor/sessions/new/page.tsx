import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { createSession } from '@/actions/sessions';
import { getClass, getLessons } from '@/lib/instructor-api';
import { getCurrentUser } from '@/lib/user';

export const instant = false;

export default async function NewSessionPage({
	searchParams,
}: {
	searchParams: Promise<{ classId?: string; error?: string }>;
}) {
	const user = await getCurrentUser();
	if (!user || user.type !== 'instructor') redirect('/login/instructor');
	const { classId: rawClassId, error } = await searchParams;
	const classId = Number(rawClassId);
	if (!Number.isInteger(classId) || classId < 1) notFound();

	const [classDetails, allLessons] = await Promise.all([getClass(classId), getLessons()]);
	if (!classDetails) notFound();
	const publishedLessons = allLessons.filter((lesson) => lesson.isPublished);

	return (
		<main className="min-h-screen bg-white dark:bg-black px-6 py-10">
			<div className="max-w-2xl mx-auto">
				<Link href={`/instructor/classes/${classId}`} className="text-sm text-black dark:text-white opacity-50 hover:opacity-100 mb-1 block">← {classDetails.name}</Link>
				<h1 className="text-2xl font-semibold text-black dark:text-white tracking-tight mb-2">Prepare a session</h1>
				<p className="text-sm text-black dark:text-white opacity-50 mb-8">Choose one published lesson and mark who is present. Other students remain members of this class.</p>
				{error && <p role="alert" className="mb-5 border border-black dark:border-white px-3 py-2 text-sm text-black dark:text-white">{error}</p>}

				{classDetails.students.length === 0 ? (
					<p className="text-sm text-black dark:text-white opacity-60">Add students to this class before preparing a session.</p>
				) : publishedLessons.length === 0 ? (
					<p className="text-sm text-black dark:text-white opacity-60">Publish a lesson before preparing a session. <Link href="/instructor/lessons" className="underline">Open lessons</Link></p>
				) : (
					<form action={createSession} className="space-y-8">
						<input type="hidden" name="classId" value={classId} />
						<fieldset>
							<legend className="text-sm font-medium text-black dark:text-white mb-2">Lesson</legend>
							<label htmlFor="lessonId" className="sr-only">Published lesson</label>
							<select id="lessonId" name="lessonId" required defaultValue="" className="w-full border border-black dark:border-white bg-white dark:bg-black text-black dark:text-white px-3 py-2 text-base">
								<option value="" disabled>Select a lesson</option>
								{publishedLessons.map((lesson) => <option key={lesson.id} value={lesson.id}>{lesson.title} · {lesson.level.label}</option>)}
							</select>
						</fieldset>
						<fieldset>
							<legend className="text-sm font-medium text-black dark:text-white mb-2">Attendance</legend>
							<ul className="divide-y divide-black/10 dark:divide-white/10">
								{classDetails.students.map((student) => (
									<li key={student.id}>
										<label className="flex items-center gap-3 py-3 text-black dark:text-white">
											<input type="checkbox" name="studentIds" value={student.id} defaultChecked className="h-4 w-4 accent-black" />
											<span className="flex-1">{student.firstName}</span>
											<span className="text-sm opacity-50">{student.level.label}</span>
										</label>
									</li>
								))}
							</ul>
						</fieldset>
						<button className="w-full bg-black dark:bg-white text-white dark:text-black py-3 text-base font-medium">Prepare session</button>
					</form>
				)}
			</div>
		</main>
	);
}
