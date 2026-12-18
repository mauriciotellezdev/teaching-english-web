'use client';

import { useActionState } from 'react';
import { instructorLogin } from '@/actions/auth';

export default function InstructorLoginPage() {
	const [state, action, pending] = useActionState(instructorLogin, null);

	return (
		<main className="min-h-screen flex items-center justify-center bg-white dark:bg-black px-4">
			<div className="w-full max-w-sm">
				<h1 className="text-2xl font-semibold text-black dark:text-white mb-8 tracking-tight">
					Instructor Login
				</h1>

				<form action={action} className="space-y-5">
					<div>
						<label
							htmlFor="email"
							className="block text-sm font-medium text-black dark:text-white mb-1"
						>
							Email
						</label>
						<input
							id="email"
							name="email"
							type="email"
							autoComplete="email"
							required
							className="w-full border border-black dark:border-white bg-white dark:bg-black text-black dark:text-white px-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white"
						/>
					</div>

					<div>
						<label
							htmlFor="password"
							className="block text-sm font-medium text-black dark:text-white mb-1"
						>
							Password
						</label>
						<input
							id="password"
							name="password"
							type="password"
							autoComplete="current-password"
							required
							className="w-full border border-black dark:border-white bg-white dark:bg-black text-black dark:text-white px-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white"
						/>
					</div>

					{state?.error && (
						<p className="text-sm text-black dark:text-white border border-black dark:border-white px-3 py-2">
							{state.error}
						</p>
					)}

					<button
						type="submit"
						disabled={pending}
						className="w-full bg-black dark:bg-white text-white dark:text-black py-2 text-base font-medium disabled:opacity-50"
					>
						{pending ? 'Signing in…' : 'Sign in'}
					</button>
				</form>
			</div>
		</main>
	);
}
