import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createClass } from '@/actions/classes';
import { getClasses } from '@/lib/instructor-api';
import { getCurrentUser } from '@/lib/user';

export const instant = false;

export default async function ClassesPage({
	searchParams,
}: {
	searchParams: Promise<{ error?: string }>;
}) {
	const user = await getCurrentUser();
	if (!user || user.type !== 'instructor') redirect('/login/instructor');

	const [{ error }, classes] = await Promise.all([searchParams, getClasses()]);

	return (
		<main className="min-h-screen bg-white dark:bg-black px-6 py-10">
			<div className="max-w-2xl mx-auto">
				<Link href="/instructor" className="text-sm text-black dark:text-white opacity-50 hover:opacity-100 mb-1 block">
					← Dashboard
				</Link>
				<h1 className="text-2xl font-semibold text-black dark:text-white tracking-tight mb-8">Classes</h1>

				{error && <p role="alert" className="mb-5 border border-black dark:border-white px-3 py-2 text-sm text-black dark:text-white">{error}</p>}

				<section className="mb-10">
					<h2 className="text-xs font-medium text-black dark:text-white opacity-40 uppercase tracking-widest mb-3">Create a class</h2>
					<form action={createClass} className="flex gap-2">
						<label htmlFor="className" className="sr-only">Class name</label>
						<input
							id="className"
							name="name"
							required
							maxLength={80}
							placeholder="e.g. Tuesday group"
							className="min-w-0 flex-1 border border-black dark:border-white bg-white dark:bg-black text-black dark:text-white px-3 py-2 text-base"
						/>
						<button className="bg-black dark:bg-white text-white dark:text-black px-4 py-2 text-sm font-medium">Create</button>
					</form>
				</section>

				<section>
					<h2 className="text-xs font-medium text-black dark:text-white opacity-40 uppercase tracking-widest mb-3">Your classes</h2>
					{classes.length === 0 ? (
						<p className="text-sm text-black dark:text-white opacity-50">No classes yet.</p>
					) : (
						<ul className="divide-y divide-black/10 dark:divide-white/10">
							{classes.map((item) => (
								<li key={item.id}>
									<Link href={`/instructor/classes/${item.id}`} className="flex items-center justify-between py-4 text-black dark:text-white hover:opacity-70">
										<span className="font-medium">{item.name}</span>
										<span className="text-sm opacity-50">{item.studentCount} {item.studentCount === 1 ? 'student' : 'students'} →</span>
									</Link>
								</li>
							))}
						</ul>
					)}
				</section>
			</div>
		</main>
	);
}
