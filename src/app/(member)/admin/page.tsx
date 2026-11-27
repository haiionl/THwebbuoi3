import { redirect } from 'next/navigation';
import { auth } from '@/auth';
import { can } from '@/lib/permissions';
import { db } from '@/lib/db';
import { formatDate } from '@/lib/format';
import { type Role } from '@/types';
import { adminAction } from './actions';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const session = await auth();
  const role = (session?.user?.role ?? 'guest') as Role;
  if (!session?.user?.email || !can(role, 'post:moderate')) {
    redirect('/forbidden');
  }

  const pendingPosts = db.posts.filter((p) => p.status === 'pending');

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Quản trị - Kiểm duyệt tin</h1>

      <p className="text-gray-600 mb-4">{pendingPosts.length} tin chờ duyệt</p>

      {pendingPosts.length === 0 ? (
        <p className="text-gray-500">Không có tin nào chờ duyệt.</p>
      ) : (
        <div className="bg-white rounded shadow-sm overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="text-left px-4 py-3">ID</th>
                <th className="text-left px-4 py-3">Tiêu đề</th>
                <th className="text-left px-4 py-3">Người đăng</th>
                <th className="text-left px-4 py-3">Ngày</th>
                <th className="text-left px-4 py-3">Hành động</th>
              </tr>
            </thead>
            <tbody>
              {pendingPosts.map((post) => (
                <tr key={post.id} className="border-t">
                  <td className="px-4 py-3">{post.id}</td>
                  <td className="px-4 py-3">{post.title}</td>
                  <td className="px-4 py-3">{post.authorEmail}</td>
                  <td className="px-4 py-3">{formatDate(post.date)}</td>
                  <td className="px-4 py-3 flex gap-2">
                    <form action={adminAction.bind(null, post.id, 'approve')}>
                      <button
                        type="submit"
                        className="text-sm bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                      >
                        Duyệt
                      </button>
                    </form>
                    <form action={adminAction.bind(null, post.id, 'hide')}>
                      <button
                        type="submit"
                        className="text-sm bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                      >
                        Ẩn
                      </button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
