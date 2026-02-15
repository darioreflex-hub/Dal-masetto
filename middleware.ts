import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
    const path = request.nextUrl.pathname;

    // Define public paths that don't need authentication
    const isPublicPath = path === '/admin/login';

    // Check if it's an admin path
    if (path.startsWith('/admin')) {
        const token = request.cookies.get('admin_session')?.value;

        if (!isPublicPath && !token) {
            // Redirect to login if trying to access admin pages without token
            return NextResponse.redirect(new URL('/admin/login', request.url));
        }

        if (isPublicPath && token) {
            // Redirect to dashboard if trying to access login while already authenticated
            return NextResponse.redirect(new URL('/admin', request.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: '/admin/:path*',
};
