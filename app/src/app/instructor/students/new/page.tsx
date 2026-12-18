'use client';

import { useActionState } from 'react';
import { createStudent } from '@/actions/students';
import { useEffect, useState } from 'react';
import Link from 'next/link';

type Level = { id: number; code: string; label: string };

export default function NewStudentPage() {
	const [state, action, pending] = useActionState(createStudent, null);
	const [levels, setLevels] = useState<Level[]>([]);

	useEffect(() => {
		fetch('/api/levels').then((r) => r.json()).then((d) => setLevels(d.levels ?? []));
	}, []);

	// After successful creation, show the access code
	if (state?.accessCode) {
		return (
			<main className="min-h-screen flex items-center justify-center bg-white dark:bg-black px-4">
				<div className="w-full max-w-sm">
					<h1 className="text-2xl font-semibold text-black dark:text-white mb-2 tracking-tight">
						Student created
					</h1>
					<p className="text-sm text-black dark:text-white opacity-60 mb-8">
						Share this code with the student via WhatsApp. They will need it to log in.
					</p>
					<div className="border border-black dark:border-white p-6 text-center mb-8">
						<p className="text-xs text-black dark:text-white opacity-40 uppercase tracking-widest mb-2">
							Access code
						</p>
						<p className="text-5xl font-mono font-semibold text-black dark:text-white tracking-widest">
							{state.accessCode}
						</p>
					</div>
					<div className="flex gap-3">
						<Link
							href="/instructor/students/new"
							className="flex-1 border border-black dark:border-white text-black dark:text-white py-2 text-sm font-medium text-center"
						>
							Add another
						</Link>
						<Link
							href="/instructor/students"
							className="flex-1 bg-black dark:bg-white text-white dark:text-black py-2 text-sm font-medium text-center"
						>
							Done
						</Link>
					</div>
				</div>
			</main>
		);
	}

	return (
		<main className="min-h-screen bg-white dark:bg-black px-6 py-10">
			<div className="max-w-sm mx-auto">
				<Link
					href="/instructor/students"
					className="text-sm text-black dark:text-white opacity-50 hover:opacity-100 mb-6 block"
				>
					← Students
				</Link>
				<h1 className="text-2xl font-semibold text-black dark:text-white mb-8 tracking-tight">
					Add student
				</h1>

				<form action={action} className="space-y-5">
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
							required
							className="w-full border border-black dark:border-white bg-white dark:bg-black text-black dark:text-white px-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white"
						/>
					</div>

					<div>
						<label
							htmlFor="whatsappNumber"
							className="block text-sm font-medium text-black dark:text-white mb-1"
						>
							WhatsApp number
							<span className="ml-1 opacity-40 font-normal">(optional)</span>
						</label>
						<input
							id="whatsappNumber"
							name="whatsappNumber"
							type="tel"
							placeholder="+52 55 1234 5678"
							className="w-full border border-black dark:border-white bg-white dark:bg-black text-black dark:text-white px-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white"
						/>
					</div>

					<div>
						<label
							htmlFor="levelId"
							className="block text-sm font-medium text-black dark:text-white mb-1"
						>
							Starting level
						</label>
						<select
							id="levelId"
							name="levelId"
							required
							className="w-full border border-black dark:border-white bg-white dark:bg-black text-black dark:text-white px-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white"
						>
							<option value="">Select a level…</option>
							{levels.map((l) => (
								<option key={l.id} value={l.id}>
									{l.label}
								</option>
							))}
						</select>
					</div>

					{state?.error && (
						<p className="text-sm text-black dark:text-white border border-black dark:border-white px-3 py-2">
							{state.error}
						</p>
					)}

					<button
						type="submit"
						disabled={pending || levels.length === 0}
						className="w-full bg-black dark:bg-white text-white dark:text-black py-2 text-base font-medium disabled:opacity-50"
					>
						{pending ? 'Creating…' : 'Create student'}
					</button>
				</form>
			</div>
		</main>
	);
}
