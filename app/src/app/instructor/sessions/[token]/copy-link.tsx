'use client';

import { useState } from 'react';

export function CopyLink({ url }: { url: string }) {
	const [copied, setCopied] = useState(false);
	return (
		<div className="flex gap-2">
			<input readOnly value={url} aria-label="Session link" className="min-w-0 flex-1 border border-black dark:border-white bg-white dark:bg-black text-black dark:text-white px-3 py-2 text-sm" />
			<button
				type="button"
				className="border border-black dark:border-white text-black dark:text-white px-3 py-2 text-sm font-medium"
				onClick={async () => {
					await navigator.clipboard.writeText(url);
					setCopied(true);
				}}
			>
				{copied ? 'Copied' : 'Copy'}
			</button>
		</div>
	);
}
