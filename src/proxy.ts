import { NextResponse, type NextRequest, type NextFetchEvent } from 'next/server';
import { auth } from '@/auth';
import { can } from '@/lib/permissions';
import { type Role } from '@/types';

const authProxy = auth((request) => {
  const session = request.auth;
  const { pathname } = request.nextUrl;

  if (pathname.startsWith('/my-posts') || pathname.startsWith('/admin')) {
    if (!session?.user) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
    const role = (session.user.role ?? 'guest') as Role;
    if (pathname.startsWith('/admin') && !can(role, 'post:moderate')) {
      return NextResponse.redirect(new URL('/forbidden', request.url));
    }
  }

  return NextResponse.next();
});

export function proxy(request: NextRequest, event: NextFetchEvent) {
  return (authProxy as unknown as (req: NextRequest, ev: NextFetchEvent) => Promise<Response>)(
    request,
    event
  );
}

export const config = {
  matcher: ['/my-posts/:path*', '/admin/:path*'],
};
