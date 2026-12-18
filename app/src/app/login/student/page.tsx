'use client';

import { useActionState } from 'react';
import { useSearchParams } from 'next/navigation';
import { studentLogin } from '@/actions/auth';
import { Suspense } from 'react';

function StudentLoginForm() {
	const searchParams = useSearchParams();
	const redirectTo = searchParams.get('redirectTo') ?? '/student';
	const [state, action, pending] = useActionState(studentLogin, null);

	return (
		<form action={action} className="space-y-5">
			<input type="hidden" name="redirectTo" value={redirectTo} />

			<div>
				<label
					htmlFor="firstName"
					className="block text-sm font-medium text-black dark:text-white mb-1"
				>
					First name
				</label>
				<input
					id="firstName"
					name="firstName"
					type="text"
					autoComplete="given-name"
					required
					className="w-full border border-black dark:border-white bg-white dark:bg-black text-black dark:text-white px-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white"
				/>
			</div>

			<div>
				<label
					htmlFor="accessCode"
					className="block text-sm font-medium text-black dark:text-white mb-1"
				>
					Access code
				</label>
				<input
					id="accessCode"
					name="accessCode"
					type="text"
					inputMode="numeric"
					pattern="\d{4}"
					maxLength={4}
					required
					placeholder="4 digits"
					className="w-full border border-black dark:border-white bg-white dark:bg-black text-black dark:text-white px-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white tracking-widest"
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
	);
}

export default function StudentLoginPage() {
	return (
		<main className="min-h-screen flex items-center justify-center bg-white dark:bg-black px-4">
			<div className="w-full max-w-sm">
				<h1 className="text-2xl font-semibold text-black dark:text-white mb-2 tracking-tight">
					English Class
				</h1>
				<p className="text-sm text-black dark:text-white mb-8 opacity-60">
					Enter your name and access code to join.
				</p>
				<Suspense>
					<StudentLoginForm />
				</Suspense>
			</div>
		</main>
	);
}
