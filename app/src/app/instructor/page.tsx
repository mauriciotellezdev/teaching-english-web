import { getCurrentUser } from '@/lib/user';
import { redirect } from 'next/navigation';
import { logout } from '@/actions/auth';

import Link from 'next/link';

export const instant = false;

export default async function InstructorDashboard() {
	const user = await getCurrentUser();
	if (!user || user.type !== 'instructor') redirect('/login/instructor');

	return (
		<main className="min-h-screen bg-white dark:bg-black px-6 py-10">
			<div className="max-w-2xl mx-auto">
				<div className="flex items-center justify-between mb-10">
					<h1 className="text-2xl font-semibold text-black dark:text-white tracking-tight">
						Dashboard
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
				<p className="text-black dark:text-white opacity-60">
					Welcome, {user.name}. Instructor dashboard coming in Phase 3.
				</p>
				<div className="mt-8 space-y-2">
					<Link
						href="/instructor/lessons"
						className="block border border-black dark:border-white text-black dark:text-white px-4 py-3 text-sm font-medium hover:opacity-70"
					>
						Lessons →
					</Link>
					<Link
						href="/instructor/classes"
						className="block border border-black dark:border-white text-black dark:text-white px-4 py-3 text-sm font-medium hover:opacity-70"
					>
						Classes →
					</Link>
					<Link
						href="/instructor/students"
						className="block border border-black dark:border-white text-black dark:text-white px-4 py-3 text-sm font-medium hover:opacity-70"
					>
						Students →
					</Link>
				</div>
			</div>
		</main>
	);
}
