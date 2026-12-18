import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createLesson } from '@/actions/lessons';
import { getLevels } from '@/lib/instructor-api';
import { getCurrentUser } from '@/lib/user';

export const instant = false;

const STRUCTURED_FIELDS = [
	['vocabulary', 'Vocabulary JSON', '[{"english":"market","spanish":"mercado"}]'],
	['pronunciation', 'Pronunciation JSON', '[{"text":"market","guide":"MÁR-ket"}]'],
	['etymology', 'Etymology JSON', '[{"word":"market","note":"From Old North French market"}]'],
	['grammar', 'Grammar sections JSON', '[{"title":"Present tense","explanation":"Use the base form with I, you, we, and they."}]'],
	['comprehension', 'Comprehension questions JSON', '[{"question":"Where does Rose go?"}]'],
] as const;

export default async function NewLessonPage({
	searchParams,
}: {
	searchParams: Promise<{ error?: string }>;
}) {
	const user = await getCurrentUser();
	if (!user || user.type !== 'instructor') redirect('/login/instructor');

	const [{ error }, levels] = await Promise.all([searchParams, getLevels()]);

	return (
		<main className="min-h-screen bg-white dark:bg-black px-6 py-10">
			<div className="max-w-2xl mx-auto">
				<Link href="/instructor/lessons" className="text-sm text-black dark:text-white opacity-50 hover:opacity-100 mb-1 block">← Lessons</Link>
				<h1 className="text-2xl font-semibold text-black dark:text-white tracking-tight mb-8">New lesson</h1>
				{error && <p role="alert" className="mb-5 border border-black dark:border-white px-3 py-2 text-sm text-black dark:text-white">{error}</p>}

				<form action={createLesson} className="space-y-6">
					<div>
						<label htmlFor="title" className="block text-sm font-medium text-black dark:text-white mb-1">Title</label>
						<input id="title" name="title" required maxLength={160} className="w-full border border-black dark:border-white bg-white dark:bg-black text-black dark:text-white px-3 py-2 text-base" />
					</div>
					<div>
						<label htmlFor="levelId" className="block text-sm font-medium text-black dark:text-white mb-1">Level</label>
						<select id="levelId" name="levelId" required defaultValue="" className="w-full border border-black dark:border-white bg-white dark:bg-black text-black dark:text-white px-3 py-2 text-base">
							<option value="" disabled>Select a level</option>
							{levels.map((level) => <option key={level.id} value={level.id}>{level.label}</option>)}
						</select>
					</div>
					<div>
						<label htmlFor="readingPassage" className="block text-sm font-medium text-black dark:text-white mb-1">Reading passage</label>
						<textarea id="readingPassage" name="readingPassage" required rows={8} className="w-full border border-black dark:border-white bg-white dark:bg-black text-black dark:text-white px-3 py-2 text-base" />
					</div>
					{STRUCTURED_FIELDS.map(([name, label, placeholder]) => (
						<div key={name}>
							<label htmlFor={name} className="block text-sm font-medium text-black dark:text-white mb-1">{label}</label>
							<textarea id={name} name={name} rows={3} placeholder={placeholder} className="w-full border border-black dark:border-white bg-white dark:bg-black text-black dark:text-white px-3 py-2 text-sm font-mono" />
							<p className="text-xs text-black dark:text-white opacity-40 mt-1">Optional. Leave blank for an empty list.</p>
						</div>
					))}
					<button className="w-full bg-black dark:bg-white text-white dark:text-black py-3 text-base font-medium">Save draft</button>
				</form>
			</div>
		</main>
	);
}
