import { getCurrentUser } from '@/lib/user';
import { getStudent } from '@/lib/instructor-api';
import { redirect, notFound } from 'next/navigation';
import Link from 'next/link';
import { RenameForm } from './rename-form';
import { ArchiveForm } from './archive-form';
import { ResetCodeForm } from './reset-code-form';

export const instant = false;

export default async function StudentDetailPage({
	params,
}: {
	params: Promise<{ id: string }>;
}) {
	const { id } = await params;
	const user = await getCurrentUser();
	if (!user || user.type !== 'instructor') redirect('/login/instructor');

	const student = await getStudent(Number(id));
	if (!student) notFound();

	return (
		<main className="min-h-screen bg-white dark:bg-black px-6 py-10">
			<div className="max-w-sm mx-auto">
				<Link
					href="/instructor/students"
					className="text-sm text-black dark:text-white opacity-50 hover:opacity-100 mb-6 block"
				>
					← Students
				</Link>

				<div className="flex items-start justify-between mb-8">
					<div>
						<h1 className="text-2xl font-semibold text-black dark:text-white tracking-tight">
							{student.firstName}
						</h1>
						<p className="text-sm text-black dark:text-white opacity-40 mt-1">
							{student.level.label}
							{student.class && <> · {student.class.name}</>}
						</p>
					</div>
					{!student.isActive && (
						<span className="text-xs border border-black dark:border-white text-black dark:text-white px-2 py-1 opacity-40">
							Archived
						</span>
					)}
				</div>

				{/* Access code */}
				<section className="mb-8">
					<h2 className="text-xs font-medium text-black dark:text-white opacity-40 uppercase tracking-widest mb-3">
						Access code
					</h2>
					<p className="text-3xl font-mono font-semibold text-black dark:text-white tracking-widest mb-4">
						{student.accessCode}
					</p>
					<ResetCodeForm id={student.id} />
				</section>

				{student.whatsappNumber && (
					<section className="mb-8">
						<h2 className="text-xs font-medium text-black dark:text-white opacity-40 uppercase tracking-widest mb-2">
							WhatsApp
						</h2>
						<p className="text-base text-black dark:text-white font-mono">
							{student.whatsappNumber}
						</p>
					</section>
				)}

				{/* Rename */}
				<section className="mb-8">
					<h2 className="text-xs font-medium text-black dark:text-white opacity-40 uppercase tracking-widest mb-3">
						Rename
					</h2>
					<RenameForm id={student.id} currentName={student.firstName} />
				</section>

				{/* Archive / restore */}
				<section>
					<ArchiveForm id={student.id} isActive={student.isActive} />
				</section>
			</div>
		</main>
	);
}
