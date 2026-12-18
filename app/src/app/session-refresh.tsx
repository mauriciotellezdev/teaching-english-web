'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export function SessionRefresh() {
	const router = useRouter();

	useEffect(() => {
		const refresh = () => {
			if (document.visibilityState === 'visible') router.refresh();
		};
		const interval = window.setInterval(refresh, 5000);
		document.addEventListener('visibilitychange', refresh);
		return () => {
			window.clearInterval(interval);
			document.removeEventListener('visibilitychange', refresh);
		};
	}, [router]);

	return null;
}
