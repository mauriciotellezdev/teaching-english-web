import { getCurrentUser } from '@/lib/user';
import { getStudents } from '@/lib/instructor-api';
import { redirect } from 'next/navigation';
import Link from 'next/link';

export const instant = false;

export default async function StudentsPage() {
	const user = await getCurrentUser();
	if (!user || user.type !== 'instructor') redirect('/login/instructor');

	const students = await getStudents();
	const active = students.filter((s) => s.isActive);
	const archived = students.filter((s) => !s.isActive);

	return (
		<main className="min-h-screen bg-white dark:bg-black px-6 py-10">
			<div className="max-w-2xl mx-auto">
				<div className="flex items-center justify-between mb-8">
					<div>
						<Link
							href="/instructor"
							className="text-sm text-black dark:text-white opacity-50 hover:opacity-100 mb-1 block"
						>
							← Dashboard
						</Link>
						<h1 className="text-2xl font-semibold text-black dark:text-white tracking-tight">
							Students
						</h1>
					</div>
					<Link
						href="/instructor/students/new"
						className="bg-black dark:bg-white text-white dark:text-black px-4 py-2 text-sm font-medium"
					>
						Add student
					</Link>
				</div>

				{active.length === 0 && archived.length === 0 ? (
					<p className="text-black dark:text-white opacity-40 text-sm">
						No students yet. Add one to get started.
					</p>
				) : (
					<>
						{active.length > 0 && (
							<section className="mb-10">
								<ul className="divide-y divide-black/10 dark:divide-white/10">
									{active.map((s) => (
										<li key={s.id}>
											<Link
												href={`/instructor/students/${s.id}`}
												className="flex items-center justify-between py-3 hover:opacity-70 transition-opacity"
											>
												<div>
													<span className="text-base text-black dark:text-white font-medium">
														{s.firstName}
													</span>
													{s.class && (
														<span className="ml-2 text-sm text-black dark:text-white opacity-40">
															{s.class.name}
														</span>
													)}
												</div>
												<span className="text-xs text-black dark:text-white opacity-40 font-mono">
													{s.level.code}
												</span>
											</Link>
										</li>
									))}
								</ul>
							</section>
						)}

						{archived.length > 0 && (
							<section>
								<h2 className="text-xs font-medium text-black dark:text-white opacity-40 uppercase tracking-widest mb-3">
									Archived
								</h2>
								<ul className="divide-y divide-black/10 dark:divide-white/10">
									{archived.map((s) => (
										<li key={s.id}>
											<Link
												href={`/instructor/students/${s.id}`}
												className="flex items-center justify-between py-3 opacity-40 hover:opacity-60 transition-opacity"
											>
												<span className="text-base text-black dark:text-white">
													{s.firstName}
												</span>
												<span className="text-xs text-black dark:text-white font-mono">
													{s.level.code}
												</span>
											</Link>
										</li>
									))}
								</ul>
							</section>
						)}
					</>
				)}
			</div>
		</main>
	);
}
