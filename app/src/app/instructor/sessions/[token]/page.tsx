import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { completeSessionLesson, endSession, setCurrentReader, setSessionLesson, startSession } from '@/actions/sessions';
import { CopyLink } from './copy-link';
import { getInstructorSession, getLessons } from '@/lib/instructor-api';
import { getCurrentUser } from '@/lib/user';
import { SessionRefresh } from '@/app/session-refresh';

export const instant = false;

export default async function InstructorSessionPage({
	params,
	searchParams,
}: {
	params: Promise<{ token: string }>;
	searchParams: Promise<{ error?: string; levelWarning?: string; completed?: string }>;
}) {
	const [{ token }, { error, levelWarning }, user] = await Promise.all([params, searchParams, getCurrentUser()]);
	if (!user || user.type !== 'instructor') redirect('/login/instructor');
	const [session, lessons] = await Promise.all([getInstructorSession(token), getLessons()]);
	if (!session) notFound();

	const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'https://teaching-english-web.vercel.app';
	const sessionUrl = `${baseUrl}/session/${session.token}`;
	const present = session.participants.filter((participant) => participant.attendance === 'present');
	const currentReader = present.find((participant) => participant.studentId === session.currentReaderId);
	const publishedLessons = lessons.filter((lesson) => lesson.isPublished);

	return (
		<main className="min-h-screen bg-white dark:bg-black px-6 py-10">
			{session.status === 'active' && <SessionRefresh />}
			<div className="max-w-2xl mx-auto">
				<Link href={`/instructor/classes/${session.class.id}`} className="text-sm text-black dark:text-white opacity-50 hover:opacity-100 mb-1 block">← {session.class.name}</Link>
				<div className="flex items-start justify-between gap-4 mb-8">
					<div>
						<h1 className="text-2xl font-semibold text-black dark:text-white tracking-tight">Session</h1>
						<p className="text-sm text-black dark:text-white opacity-50 mt-1">{session.class.name} · {session.lesson?.title}</p>
					</div>
					<span className="shrink-0 text-xs uppercase tracking-widest text-black dark:text-white opacity-50">{session.status}</span>
				</div>

				{levelWarning && <p className="mb-5 border border-black dark:border-white px-3 py-2 text-sm text-black dark:text-white">The present students are more than one level apart. You can continue with this session.</p>}
				{error && <p role="alert" className="mb-5 border border-black dark:border-white px-3 py-2 text-sm text-black dark:text-white">{error}</p>}
				{session.isCompleted && <p className="mb-5 border border-black dark:border-white px-3 py-2 text-sm text-black dark:text-white">Lesson completed. Present students can now review it in My Lessons.</p>}

				{session.status !== 'ended' && (
					<section className="mb-10">
						<h2 className="text-xs font-medium text-black dark:text-white opacity-40 uppercase tracking-widest mb-3">Lesson</h2>
						<form action={setSessionLesson} className="flex gap-2">
							<input type="hidden" name="token" value={session.token} />
							<label htmlFor="sessionLessonId" className="sr-only">Choose lesson</label>
							<select id="sessionLessonId" name="lessonId" defaultValue={session.lesson?.id ?? ''} required className="min-w-0 flex-1 border border-black dark:border-white bg-white dark:bg-black text-black dark:text-white px-3 py-2 text-base">
								{publishedLessons.map((lesson) => <option key={lesson.id} value={lesson.id}>{lesson.title} · {lesson.level.label}</option>)}
							</select>
							<button className="border border-black dark:border-white text-black dark:text-white px-4 py-2 text-sm font-medium">Change</button>
						</form>
					</section>
				)}

				{session.lesson?.readingPassage && (
					<section className="mb-10 border border-black/10 dark:border-white/20 p-5">
						<h2 className="text-xs font-medium text-black dark:text-white opacity-40 uppercase tracking-widest mb-4">Lesson preview</h2>
						{session.lesson.readingPassage.split(/\n\s*\n/).map((paragraph, index) => (
							<p key={index} className="max-w-prose text-base leading-7 text-black dark:text-white mb-4">{paragraph}</p>
						))}
					</section>
				)}

				{session.status !== 'ended' && (
					<section className="mb-10">
						<h2 className="text-xs font-medium text-black dark:text-white opacity-40 uppercase tracking-widest mb-3">Student link</h2>
						{session.status === 'active' ? (
							<CopyLink url={sessionUrl} />
						) : (
							<p className="text-sm text-black dark:text-white opacity-60">Start the session to activate its student link.</p>
						)}
					</section>
				)}

				<section className="mb-10">
					<div className="flex items-center justify-between gap-4 mb-3">
						<h2 className="text-xs font-medium text-black dark:text-white opacity-40 uppercase tracking-widest">Attendance</h2>
						<span className="text-xs text-black dark:text-white opacity-40">{present.length} present · {session.participants.length - present.length} absent</span>
					</div>
					<ul className="divide-y divide-black/10 dark:divide-white/10">
						{session.participants.map((participant) => (
							<li key={participant.studentId} className="flex items-center justify-between py-3">
								<span className={`text-sm text-black dark:text-white ${participant.attendance === 'absent' ? 'opacity-40' : ''}`}>
									{participant.firstName} <span className="opacity-50">· {participant.level.label}</span>
								</span>
								<span className="text-xs text-black dark:text-white opacity-50">
									{participant.attendance === 'absent' ? 'Absent' : participant.isConnected ? 'Connected' : 'Present'}
								</span>
							</li>
						))}
					</ul>
				</section>

				{session.status !== 'ended' && (
					<section className="mb-10">
						<h2 className="text-xs font-medium text-black dark:text-white opacity-40 uppercase tracking-widest mb-3">Current reader</h2>
						{currentReader && <p className="text-sm text-black dark:text-white mb-3">{currentReader.firstName} is reading.</p>}
						<form action={setCurrentReader} className="flex gap-2">
							<input type="hidden" name="token" value={session.token} />
							<label htmlFor="currentReaderId" className="sr-only">Choose reader</label>
							<select id="currentReaderId" name="currentReaderId" defaultValue={session.currentReaderId ?? ''} required className="min-w-0 flex-1 border border-black dark:border-white bg-white dark:bg-black text-black dark:text-white px-3 py-2 text-base">
								{present.map((participant) => <option key={participant.studentId} value={participant.studentId}>{participant.firstName}</option>)}
							</select>
							<button className="border border-black dark:border-white text-black dark:text-white px-4 py-2 text-sm font-medium">Set reader</button>
						</form>
					</section>
				)}

				{session.status === 'preparing' && (
					<form action={startSession}>
						<input type="hidden" name="token" value={session.token} />
						<button className="w-full bg-black dark:bg-white text-white dark:text-black py-3 text-base font-medium">Start session</button>
					</form>
				)}
				{session.status === 'active' && (
					<div className="space-y-3">
						{!session.isCompleted && (
							<form action={completeSessionLesson}>
								<input type="hidden" name="token" value={session.token} />
								<button className="w-full bg-black dark:bg-white text-white dark:text-black py-3 text-base font-medium">Mark lesson completed</button>
							</form>
						)}
						<form action={endSession}>
							<input type="hidden" name="token" value={session.token} />
							<button className="w-full border border-black dark:border-white text-black dark:text-white py-3 text-base font-medium">End session</button>
						</form>
					</div>
				)}
				{session.status === 'ended' && <p className="text-sm text-black dark:text-white opacity-50">This session has ended.</p>}
			</div>
		</main>
	);
}
