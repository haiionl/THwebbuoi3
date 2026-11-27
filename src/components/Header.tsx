'use client';

import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';

export default function Header() {
  const { data: session } = useSession();

  return (
    <header className="bg-blue-700 text-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold hover:text-blue-200">
          🔍 Tìm đồ thất lạc
        </Link>
        <nav className="flex items-center gap-4">
          <Link href="/posts" className="hover:text-blue-200">Tin đăng</Link>
          {session?.user ? (
            <>
              <Link href="/my-posts" className="hover:text-blue-200">Tin của tôi</Link>
              {session.user.role === 'admin' && (
                <Link href="/admin" className="hover:text-blue-200">Quản trị</Link>
              )}
              <span className="text-blue-200 text-sm">{session.user.name}</span>
              <button
                type="button"
                onClick={() => signOut({ callbackUrl: '/' })}
                className="bg-blue-800 px-3 py-1 rounded text-sm hover:bg-blue-900"
              >
                Đăng xuất
              </button>
            </>
          ) : (
            <Link href="/login" className="bg-white text-blue-700 px-3 py-1 rounded text-sm hover:bg-blue-100">
              Đăng nhập
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
