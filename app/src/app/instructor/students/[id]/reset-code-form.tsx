'use client';

import { useActionState } from 'react';
import { resetStudentCode } from '@/actions/students';

export function ResetCodeForm({ id }: { id: number }) {
	const [state, action, pending] = useActionState(resetStudentCode, null);

	if (state?.accessCode) {
		return (
			<div className="border border-black dark:border-white p-4">
				<p className="text-xs text-black dark:text-white opacity-40 uppercase tracking-widest mb-2">
					New code — give this to the student
				</p>
				<p className="text-3xl font-mono font-semibold text-black dark:text-white tracking-widest">
					{state.accessCode}
				</p>
			</div>
		);
	}

	return (
		<form action={action}>
			<input type="hidden" name="id" value={id} />
			{state?.error && (
				<p className="text-xs text-black dark:text-white opacity-60 mb-2">{state.error}</p>
			)}
			<button
				type="submit"
				disabled={pending}
				className="text-sm text-black dark:text-white underline underline-offset-2 opacity-50 hover:opacity-100 disabled:opacity-30"
			>
				{pending ? '…' : 'Reset access code'}
			</button>
		</form>
	);
}
