import { getCurrentUser } from '@/lib/user';
import { redirect } from 'next/navigation';
import { logout } from '@/actions/auth';

export const instant = false;

export default async function StudentDashboard() {
	const user = await getCurrentUser();
	if (!user || user.type !== 'student') redirect('/login/student');

	return (
		<main className="min-h-screen bg-white dark:bg-black px-6 py-10">
			<div className="max-w-2xl mx-auto">
				<div className="flex items-center justify-between mb-10">
					<h1 className="text-2xl font-semibold text-black dark:text-white tracking-tight">
						My Lessons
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
					Welcome, {user.firstName}. Your lesson history will appear here.
				</p>
			</div>
		</main>
	);
}
