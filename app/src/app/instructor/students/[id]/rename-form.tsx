'use client';

import { useActionState } from 'react';
import { updateStudentName } from '@/actions/students';

export function RenameForm({ id, currentName }: { id: number; currentName: string }) {
	const [state, action, pending] = useActionState(updateStudentName, null);

	if (state && !state.error) {
		return <p className="text-sm text-black dark:text-white opacity-60">Name updated.</p>;
	}

	return (
		<form action={action} className="flex gap-2">
			<input type="hidden" name="id" value={id} />
			<input
				name="firstName"
				type="text"
				defaultValue={currentName}
				required
				className="flex-1 border border-black dark:border-white bg-white dark:bg-black text-black dark:text-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white"
			/>
			<button
				type="submit"
				disabled={pending}
				className="border border-black dark:border-white text-black dark:text-white px-3 py-2 text-sm disabled:opacity-50"
			>
				{pending ? '…' : 'Save'}
			</button>
			{state?.error && (
				<p className="text-xs text-black dark:text-white opacity-60 mt-1">{state.error}</p>
			)}
		</form>
	);
}
