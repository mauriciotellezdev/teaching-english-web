import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { setLessonPublished, updateLesson } from '@/actions/lessons';
import { getLesson, getLevels } from '@/lib/instructor-api';
import { getCurrentUser } from '@/lib/user';

export const instant = false;

const STRUCTURED_FIELDS = [
	['vocabulary', 'Vocabulary JSON'],
	['pronunciation', 'Pronunciation JSON'],
	['etymology', 'Etymology JSON'],
	['grammar', 'Grammar sections JSON'],
	['comprehension', 'Comprehension questions JSON'],
] as const;

export default async function LessonDetailPage({
	params,
	searchParams,
}: {
	params: Promise<{ id: string }>;
	searchParams: Promise<{ error?: string }>;
}) {
	const [{ id }, { error }, user] = await Promise.all([params, searchParams, getCurrentUser()]);
	if (!user || user.type !== 'instructor') redirect('/login/instructor');
	const lessonId = Number(id);
	if (!Number.isInteger(lessonId) || lessonId < 1) notFound();

	const [lesson, levels] = await Promise.all([getLesson(lessonId), getLevels()]);
	if (!lesson) notFound();

	return (
		<main className="min-h-screen bg-white dark:bg-black px-6 py-10">
			<div className="max-w-2xl mx-auto">
				<Link href="/instructor/lessons" className="text-sm text-black dark:text-white opacity-50 hover:opacity-100 mb-1 block">← Lessons</Link>
				<div className="flex items-center justify-between gap-4 mb-8">
					<div>
						<h1 className="text-2xl font-semibold text-black dark:text-white tracking-tight">{lesson.title}</h1>
						<p className="text-sm text-black dark:text-white opacity-50 mt-1">{lesson.level.label} · {lesson.isPublished ? 'Published' : 'Draft'}</p>
					</div>
					<form action={setLessonPublished}>
						<input type="hidden" name="lessonId" value={lesson.id} />
						<input type="hidden" name="isPublished" value={lesson.isPublished ? 'false' : 'true'} />
						<button className="shrink-0 bg-black dark:bg-white text-white dark:text-black px-4 py-2 text-sm font-medium">
							{lesson.isPublished ? 'Unpublish' : 'Publish'}
						</button>
					</form>
				</div>
				{error && <p role="alert" className="mb-5 border border-black dark:border-white px-3 py-2 text-sm text-black dark:text-white">{error}</p>}

				<section className="mb-10 border border-black/10 dark:border-white/20 p-5">
					<h2 className="text-xs font-medium text-black dark:text-white opacity-40 uppercase tracking-widest mb-4">Preview</h2>
					<article className="max-w-prose">
						<h3 className="text-xl font-semibold text-black dark:text-white mb-4">{lesson.title}</h3>
						{lesson.readingPassage.split(/\n\s*\n/).map((paragraph, index) => (
							<p key={index} className="text-base leading-7 text-black dark:text-white mb-4">{paragraph}</p>
						))}
						{STRUCTURED_FIELDS.map(([key, label]) => {
							const value = lesson[key];
							if (!Array.isArray(value) || value.length === 0) return null;
							return (
								<section key={key} className="mt-6">
									<h4 className="font-semibold text-black dark:text-white mb-2">{label.replace(' JSON', '')}</h4>
									<pre className="whitespace-pre-wrap text-sm text-black dark:text-white opacity-70">{JSON.stringify(value, null, 2)}</pre>
								</section>
							);
						})}
					</article>
				</section>

				<details>
					<summary className="cursor-pointer text-sm font-medium text-black dark:text-white underline underline-offset-2 mb-5">Edit lesson</summary>
					<form action={updateLesson} className="space-y-6">
						<input type="hidden" name="lessonId" value={lesson.id} />
						<div>
							<label htmlFor="title" className="block text-sm font-medium text-black dark:text-white mb-1">Title</label>
							<input id="title" name="title" required maxLength={160} defaultValue={lesson.title} className="w-full border border-black dark:border-white bg-white dark:bg-black text-black dark:text-white px-3 py-2 text-base" />
						</div>
						<div>
							<label htmlFor="levelId" className="block text-sm font-medium text-black dark:text-white mb-1">Level</label>
							<select id="levelId" name="levelId" required defaultValue={lesson.level.id} className="w-full border border-black dark:border-white bg-white dark:bg-black text-black dark:text-white px-3 py-2 text-base">
								{levels.map((level) => <option key={level.id} value={level.id}>{level.label}</option>)}
							</select>
						</div>
						<div>
							<label htmlFor="readingPassage" className="block text-sm font-medium text-black dark:text-white mb-1">Reading passage</label>
							<textarea id="readingPassage" name="readingPassage" required rows={8} defaultValue={lesson.readingPassage} className="w-full border border-black dark:border-white bg-white dark:bg-black text-black dark:text-white px-3 py-2 text-base" />
						</div>
						{STRUCTURED_FIELDS.map(([name, label]) => (
							<div key={name}>
								<label htmlFor={name} className="block text-sm font-medium text-black dark:text-white mb-1">{label}</label>
								<textarea id={name} name={name} rows={4} defaultValue={JSON.stringify(lesson[name], null, 2)} className="w-full border border-black dark:border-white bg-white dark:bg-black text-black dark:text-white px-3 py-2 text-sm font-mono" />
							</div>
						))}
						<button className="w-full border border-black dark:border-white text-black dark:text-white py-3 text-base font-medium">Save changes</button>
					</form>
				</details>
			</div>
		</main>
	);
}
