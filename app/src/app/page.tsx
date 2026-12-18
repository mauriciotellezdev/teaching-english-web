import Link from 'next/link';

export default function Home() {
	return (
		<main className="min-h-screen flex items-center justify-center bg-white dark:bg-black px-4">
			<div className="w-full max-w-sm space-y-4">
				<h1 className="text-2xl font-semibold text-black dark:text-white tracking-tight mb-8">
					English Class
				</h1>
				<Link
					href="/login/student"
					className="block w-full bg-black dark:bg-white text-white dark:text-black py-2 text-base font-medium text-center"
				>
					Student login
				</Link>
				<Link
					href="/login/instructor"
					className="block w-full border border-black dark:border-white text-black dark:text-white py-2 text-base font-medium text-center"
				>
					Instructor login
				</Link>
			</div>
		</main>
	);
}
