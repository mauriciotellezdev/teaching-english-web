'use client';

import { useActionState } from 'react';
import { archiveStudent } from '@/actions/students';

export function ArchiveForm({ id, isActive }: { id: number; isActive: boolean }) {
	const [state, action, pending] = useActionState(archiveStudent, null);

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
				{pending ? '…' : isActive ? 'Archive student' : 'Restore student'}
			</button>
		</form>
	);
}
