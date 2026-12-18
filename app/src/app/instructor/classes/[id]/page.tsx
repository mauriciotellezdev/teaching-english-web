import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { assignStudentToClass, removeStudentFromClass, renameClass } from '@/actions/classes';
import { getClass, getStudents } from '@/lib/instructor-api';
import { getCurrentUser } from '@/lib/user';

export const instant = false;

export default async function ClassDetailPage({
	params,
	searchParams,
}: {
	params: Promise<{ id: string }>;
	searchParams: Promise<{ error?: string }>;
}) {
	const [{ id }, { error }, user] = await Promise.all([params, searchParams, getCurrentUser()]);
	if (!user || user.type !== 'instructor') redirect('/login/instructor');

	const classId = Number(id);
	if (!Number.isInteger(classId) || classId < 1) notFound();

	const [classDetails, students] = await Promise.all([getClass(classId), getStudents()]);
	if (!classDetails) notFound();

	const memberIds = new Set(classDetails.students.map((student) => student.id));
	const assignableStudents = students.filter((student) => student.isActive && !memberIds.has(student.id));

	return (
		<main className="min-h-screen bg-white dark:bg-black px-6 py-10">
			<div className="max-w-2xl mx-auto">
				<Link href="/instructor/classes" className="text-sm text-black dark:text-white opacity-50 hover:opacity-100 mb-1 block">
					← Classes
				</Link>
				<h1 className="text-2xl font-semibold text-black dark:text-white tracking-tight mb-8">{classDetails.name}</h1>
				<div className="mb-8">
					<Link href={`/instructor/sessions/new?classId=${classDetails.id}`} className="inline-block bg-black dark:bg-white text-white dark:text-black px-4 py-2 text-sm font-medium">
						Prepare session
					</Link>
				</div>

				{error && <p role="alert" className="mb-5 border border-black dark:border-white px-3 py-2 text-sm text-black dark:text-white">{error}</p>}

				<section className="mb-10">
					<h2 className="text-xs font-medium text-black dark:text-white opacity-40 uppercase tracking-widest mb-3">Rename class</h2>
					<form action={renameClass} className="flex gap-2">
						<input type="hidden" name="classId" value={classDetails.id} />
						<label htmlFor="className" className="sr-only">Class name</label>
						<input
							id="className"
							name="name"
							required
							maxLength={80}
							defaultValue={classDetails.name}
							className="min-w-0 flex-1 border border-black dark:border-white bg-white dark:bg-black text-black dark:text-white px-3 py-2 text-base"
						/>
						<button className="border border-black dark:border-white text-black dark:text-white px-4 py-2 text-sm font-medium">Save</button>
					</form>
				</section>

				<section className="mb-10">
					<h2 className="text-xs font-medium text-black dark:text-white opacity-40 uppercase tracking-widest mb-3">Students</h2>
					{classDetails.students.length === 0 ? (
						<p className="text-sm text-black dark:text-white opacity-50 mb-4">No students in this class yet.</p>
					) : (
						<ul className="divide-y divide-black/10 dark:divide-white/10 mb-5">
							{classDetails.students.map((student) => (
								<li key={student.id} className="flex items-center justify-between gap-4 py-3">
									<Link href={`/instructor/students/${student.id}`} className="min-w-0 text-black dark:text-white hover:opacity-70">
										<span className="font-medium">{student.firstName}</span>
										<span className="ml-2 text-sm opacity-50">{student.level.label}</span>
									</Link>
									<form action={removeStudentFromClass}>
										<input type="hidden" name="classId" value={classDetails.id} />
										<input type="hidden" name="studentId" value={student.id} />
										<button className="text-sm text-black dark:text-white underline underline-offset-2">Remove</button>
									</form>
								</li>
							))}
						</ul>
					)}

					{assignableStudents.length > 0 ? (
						<form action={assignStudentToClass} className="flex gap-2">
							<input type="hidden" name="classId" value={classDetails.id} />
							<label htmlFor="studentId" className="sr-only">Student to add or move</label>
							<select
								id="studentId"
								name="studentId"
								required
								defaultValue=""
								className="min-w-0 flex-1 border border-black dark:border-white bg-white dark:bg-black text-black dark:text-white px-3 py-2 text-base"
							>
								<option value="" disabled>Select a student</option>
								{assignableStudents.map((student) => (
									<option key={student.id} value={student.id}>
										{student.firstName}{student.class ? ` · currently in ${student.class.name}` : ''}
									</option>
								))}
							</select>
							<button className="bg-black dark:bg-white text-white dark:text-black px-4 py-2 text-sm font-medium">Add / move</button>
						</form>
					) : (
						<p className="text-sm text-black dark:text-white opacity-50">All active students are already in this class.</p>
					)}
				</section>
			</div>
		</main>
	);
}
