import { getStudentSession } from '@/lib/instructor-api';
import { getCurrentUser } from '@/lib/user';
import { logout } from '@/actions/auth';
import { redirect } from 'next/navigation';
import { SessionRefresh } from '@/app/session-refresh';

export const instant = false;

export default async function StudentSessionPage({
	params,
}: {
	params: Promise<{ token: string }>;
}) {
	const { token } = await params;
	const user = await getCurrentUser();
	if (!user) redirect(`/login/student?redirectTo=${encodeURIComponent(`/session/${token}`)}`);
	if (user.type !== 'student') redirect('/instructor');

	const { session, error } = await getStudentSession(token);
	if (!session) {
		return (
			<main className="min-h-screen bg-white dark:bg-black px-6 py-10">
				<div className="max-w-xl mx-auto">
					<h1 className="text-2xl font-semibold text-black dark:text-white mb-3">Session unavailable</h1>
					<p className="text-sm text-black dark:text-white opacity-60">{error ?? 'This session link is invalid or you are not marked present.'}</p>
				</div>
			</main>
		);
	}

	const currentReader = session.participants.find((participant) => participant.studentId === session.currentReaderId);

	return (
		<main className="min-h-screen bg-white dark:bg-black px-6 py-8">
			<SessionRefresh />
			<div className="max-w-2xl mx-auto">
				<header className="flex items-start justify-between gap-4 mb-8">
					<div>
						<p className="text-xs uppercase tracking-widest text-black dark:text-white opacity-40 mb-2">{session.class.name}</p>
						<h1 className="text-2xl font-semibold text-black dark:text-white tracking-tight">{session.lesson?.title ?? 'Lesson'}</h1>
						{currentReader && <p className="text-sm text-black dark:text-white opacity-60 mt-2">{currentReader.firstName} is reading now.</p>}
					</div>
					<form action={logout}>
						<button className="text-sm text-black dark:text-white underline underline-offset-2">Sign out</button>
					</form>
				</header>
				<p className="text-sm text-black dark:text-white opacity-60 mb-6">
					{user.id === session.currentReaderId
						? 'Lee el pasaje en voz alta cuando te toque.'
						: 'Sigue la lectura y escucha a tu compañero.'}
				</p>

				{session.lesson?.readingPassage && (
					<article className="max-w-prose text-black dark:text-white">
						{session.lesson.readingPassage.split(/\n\s*\n/).map((paragraph, index) => (
							<p key={index} className="text-lg leading-8 mb-5">{paragraph}</p>
						))}
					</article>
				)}
				{session.lesson && (
					<div className="max-w-prose text-black dark:text-white space-y-8 mt-8">
						{([
							['Vocabulary', session.lesson.vocabulary],
							['Pronunciation', session.lesson.pronunciation],
							['Word origins', session.lesson.etymology],
							['Grammar', session.lesson.grammar],
							['Questions', session.lesson.comprehension],
						] as const).map(([heading, entries]) => entries.length > 0 && (
							<section key={heading}>
								<h2 className="text-base font-semibold mb-3">{heading}</h2>
								<ul className="space-y-3">
									{entries.map((entry, index) => (
										<li key={index} className="text-base leading-7">
											{typeof entry === 'string' ? entry : JSON.stringify(entry)}
										</li>
									))}
								</ul>
							</section>
						))}
					</div>
				)}

				<details className="mt-10 border-t border-black/10 dark:border-white/20 pt-4">
					<summary className="cursor-pointer text-sm font-medium text-black dark:text-white">Session roster</summary>
					<ul className="mt-3 divide-y divide-black/10 dark:divide-white/10">
						{session.participants.filter((participant) => participant.attendance === 'present').map((participant) => (
							<li key={participant.studentId} className="flex justify-between py-3 text-sm text-black dark:text-white">
								<span>{participant.firstName}{participant.studentId === session.currentReaderId ? ' · reading' : ''}</span>
								<span className="opacity-50">{participant.isConnected ? 'Here' : 'Present'}</span>
							</li>
						))}
					</ul>
				</details>
			</div>
		</main>
	);
}
