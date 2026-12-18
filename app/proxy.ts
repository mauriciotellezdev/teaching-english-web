import { type NextRequest, NextResponse } from 'next/server';

const COOKIE_NAME = 'auth_token';

// Routes that require an authenticated instructor
const INSTRUCTOR_ROUTES = /^\/instructor(\/|$)/;
// Routes that require an authenticated student
const STUDENT_ROUTES = /^\/student(\/|$)/;

export default function proxy(request: NextRequest): NextResponse {
	const { pathname } = request.nextUrl;
	const token = request.cookies.get(COOKIE_NAME)?.value;

	if (INSTRUCTOR_ROUTES.test(pathname)) {
		if (!token) {
			const url = request.nextUrl.clone();
			url.pathname = '/login/instructor';
			return NextResponse.redirect(url);
		}
	}

	if (STUDENT_ROUTES.test(pathname)) {
		if (!token) {
			const url = request.nextUrl.clone();
			url.pathname = '/login/student';
			url.searchParams.set('redirectTo', pathname + request.nextUrl.search);
			return NextResponse.redirect(url);
		}
	}

	return NextResponse.next();
}

export const config = {
	matcher: ['/instructor/:path*', '/student/:path*'],
};
