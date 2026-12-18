import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { completeSessionLesson, endSession, setCurrentReader, setSessionLesson, startSession } from '@/actions/sessions';
import { CopyLink } from './copy-link';
import { LessonEntries } from '@/components/lesson-entries';
import { getInstructorSession, getLessons } from '@/lib/instructor-api';
import { getCurrentUser } from '@/lib/user';
import { SessionRefresh } from '@/app/session-refresh';

export const instant = false;

const LESSON_SECTIONS = [
	['Vocabulary', 'vocabulary'],
	['Pronunciation', 'pronunciation'],
	['Word origins', 'etymology'],
	['Grammar', 'grammar'],
	['Questions', 'comprehension'],
] as const;

export default async function InstructorSessionPage({
	params,
	searchParams,
}: {
	params: Promise<{ token: string }>;
	searchParams: Promise<{ error?: string; levelWarning?: string }>;
}) {
	const [{ token }, { error, levelWarning }, user] = await Promise.all([params, searchParams, getCurrentUser()]);
	if (!user || user.type !== 'instructor') redirect('/login/instructor');
	const [session, lessons] = await Promise.all([getInstructorSession(token), getLessons()]);
	if (!session) notFound();

	const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'https://teaching-english-web.vercel.app';
	const sessionUrl = `${baseUrl}/session/${session.token}`;
	const present = session.participants.filter((participant) => participant.attendance === 'present');
	const absent = session.participants.filter((participant) => participant.attendance === 'absent');
	const currentReader = present.find((participant) => participant.studentId === session.currentReaderId);
	const publishedLessons = lessons.filter((lesson) => lesson.isPublished);

	return (
		<main className="min-h-screen bg-neutral-50 dark:bg-neutral-950 px-4 py-5 sm:px-6 sm:py-8">
			{session.status === 'active' && <SessionRefresh />}
			<div className="max-w-6xl mx-auto">
				<header className="flex items-center justify-between gap-4 mb-6">
					<div className="min-w-0">
						<Link href={`/instructor/classes/${session.class.id}`} className="text-sm text-black dark:text-white opacity-50 hover:opacity-100">← {session.class.name}</Link>
						<h1 className="text-2xl sm:text-3xl font-semibold text-black dark:text-white tracking-tight mt-2">{session.status === 'active' ? 'Teaching room' : 'Session room'}</h1>
					</div>
					<span className="shrink-0 inline-flex items-center gap-2 border border-black/15 dark:border-white/20 px-3 py-1.5 text-xs uppercase tracking-widest text-black dark:text-white">
						<span className={`h-2 w-2 rounded-full ${session.status === 'active' ? 'bg-green-600' : session.status === 'preparing' ? 'bg-amber-500' : 'bg-neutral-400'}`} />
						{session.status}
					</span>
				</header>

				{levelWarning && <p className="mb-4 border border-amber-500/50 bg-amber-50 dark:bg-amber-950/20 px-4 py-3 text-sm text-black dark:text-white">The present students are more than one level apart. You can continue with this session.</p>}
				{error && <p role="alert" className="mb-4 border border-red-600/50 bg-red-50 dark:bg-red-950/20 px-4 py-3 text-sm text-black dark:text-white">{error}</p>}
				{session.isCompleted && <p role="status" className="mb-4 border border-green-700/40 bg-green-50 dark:bg-green-950/20 px-4 py-3 text-sm text-black dark:text-white">Lesson completed. Present students can review it in My Lessons.</p>}

				<div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
					<section className="min-w-0 bg-white dark:bg-black border border-black/10 dark:border-white/15 px-5 py-6 sm:px-8 sm:py-9">
						{session.lesson ? (
							<>
								<p className="text-xs uppercase tracking-widest text-black dark:text-white opacity-40 mb-3">{session.lesson.title}</p>
								{session.lesson.readingPassage?.split(/\n\s*\n/).map((paragraph, index) => (
									<p key={index} className="max-w-prose text-xl sm:text-2xl leading-9 sm:leading-10 text-black dark:text-white mb-6">{paragraph}</p>
								))}
								{LESSON_SECTIONS.map(([heading, key]) => {
									const entries = session.lesson?.[key];
									if (!Array.isArray(entries) || entries.length === 0) return null;
									return (
										<section key={key} className="max-w-prose border-t border-black/10 dark:border-white/15 pt-5 mt-8">
											<h2 className="text-lg font-semibold text-black dark:text-white mb-3">{heading}</h2>
											<div className="text-black dark:text-white"><LessonEntries entries={entries} /></div>
										</section>
									);
								})}
							</>
						) : (
							<p className="text-sm text-black dark:text-white opacity-50">Choose a lesson to display it here.</p>
						)}
					</section>

					<aside className="space-y-4 lg:sticky lg:top-5">
						<section className="bg-white dark:bg-black border border-black/10 dark:border-white/15 p-4">
							<div className="flex items-center justify-between mb-3">
								<h2 className="font-semibold text-black dark:text-white">Classroom</h2>
								<span className="text-xs text-black dark:text-white opacity-50">{present.length} present</span>
							</div>
							{currentReader ? (
								<div className="border border-black dark:border-white px-3 py-3 mb-4">
									<p className="text-xs uppercase tracking-widest text-black dark:text-white opacity-40 mb-1">Reading now</p>
									<p className="text-lg font-semibold text-black dark:text-white">{currentReader.firstName}</p>
								</div>
							) : <p className="text-sm text-black dark:text-white opacity-50 mb-4">No reader selected.</p>}
							{session.status !== 'ended' && (
								<form action={setCurrentReader} className="flex gap-2">
									<input type="hidden" name="token" value={session.token} />
									<label htmlFor="currentReaderId" className="sr-only">Choose reader</label>
									<select id="currentReaderId" name="currentReaderId" defaultValue={session.currentReaderId ?? ''} required className="min-w-0 flex-1 border border-black dark:border-white bg-white dark:bg-black text-black dark:text-white px-3 py-2 text-sm">
										{present.map((participant) => <option key={participant.studentId} value={participant.studentId}>{participant.firstName}</option>)}
									</select>
									<button className="border border-black dark:border-white text-black dark:text-white px-3 py-2 text-sm font-medium">Set reader</button>
								</form>
							)}
							<ul className="mt-4 divide-y divide-black/10 dark:divide-white/10">
								{present.map((participant) => (
									<li key={participant.studentId} className="flex items-center justify-between py-2 text-sm text-black dark:text-white">
										<span>{participant.firstName}{participant.studentId === session.currentReaderId ? ' · reader' : ''}</span>
										<span className="text-xs opacity-50">{participant.isConnected ? 'Here' : 'Waiting'}</span>
									</li>
								))}
							</ul>
							{absent.length > 0 && (
								<details className="mt-2 text-sm text-black dark:text-white opacity-50">
									<summary className="cursor-pointer py-2">{absent.length} absent</summary>
									<ul className="pl-4 pb-2">{absent.map((participant) => <li key={participant.studentId}>{participant.firstName}</li>)}</ul>
								</details>
							)}
						</section>

						{session.status !== 'ended' && (
							<section className="bg-white dark:bg-black border border-black/10 dark:border-white/15 p-4">
								<h2 className="font-semibold text-black dark:text-white mb-3">Lesson</h2>
								{session.isCompleted ? (
									<p className="text-sm text-black dark:text-white opacity-50">Completion recorded.</p>
								) : (
									<form action={setSessionLesson} className="flex gap-2">
										<input type="hidden" name="token" value={session.token} />
										<label htmlFor="sessionLessonId" className="sr-only">Choose lesson</label>
										<select id="sessionLessonId" name="lessonId" defaultValue={session.lesson?.id ?? ''} required className="min-w-0 flex-1 border border-black dark:border-white bg-white dark:bg-black text-black dark:text-white px-2 py-2 text-sm">
											{publishedLessons.map((lesson) => <option key={lesson.id} value={lesson.id}>{lesson.title}</option>)}
										</select>
										<button className="border border-black dark:border-white text-black dark:text-white px-3 py-2 text-sm font-medium">Change</button>
									</form>
								)}
							</section>
						)}

						{session.status !== 'ended' && (
							<section className="bg-white dark:bg-black border border-black/10 dark:border-white/15 p-4">
								<h2 className="font-semibold text-black dark:text-white mb-3">Student link</h2>
								{session.status === 'active' ? <CopyLink url={sessionUrl} /> : <p className="text-sm text-black dark:text-white opacity-50">Start the session to activate the link.</p>}
							</section>
						)}

						{session.status === 'preparing' && (
							<form action={startSession}>
								<input type="hidden" name="token" value={session.token} />
								<button className="w-full bg-black dark:bg-white text-white dark:text-black px-4 py-3 font-semibold">Start class</button>
							</form>
						)}
						{session.status === 'active' && (
							<div className="space-y-2">
								{!session.isCompleted && (
									<form action={completeSessionLesson}>
										<input type="hidden" name="token" value={session.token} />
										<button className="w-full bg-black dark:bg-white text-white dark:text-black px-4 py-3 font-semibold">Mark lesson complete</button>
									</form>
								)}
								<form action={endSession}>
									<input type="hidden" name="token" value={session.token} />
									<button className="w-full border border-black dark:border-white text-black dark:text-white px-4 py-3 font-medium">End class</button>
								</form>
							</div>
						)}
						{session.status === 'ended' && <p className="bg-white dark:bg-black border border-black/10 dark:border-white/15 p-4 text-sm text-black dark:text-white opacity-60">This class has ended.</p>}
					</aside>
				</div>
			</div>
		</main>
	);
}
