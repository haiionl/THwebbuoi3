import Link from 'next/link';
import { auth } from '@/auth';
import { listMine } from '@/lib/my-posts';
import { formatDate, statusLabel } from '@/lib/format';
import { can } from '@/lib/permissions';
import { type Role } from '@/types';
import PostForm from '@/components/PostForm';
import { createPostAction, resolvePostAction } from './actions';

export const dynamic = 'force-dynamic';

interface PageProps {
  searchParams: Promise<{ status?: string; limit?: string }>;
}

const STATUS_OPTIONS = [
  { value: '', label: 'Tất cả' },
  { value: 'pending', label: 'Chờ duyệt' },
  { value: 'approved', label: 'Đang hiển thị' },
  { value: 'hidden', label: 'Đã ẩn' },
];

export default async function MyPostsPage({ searchParams }: PageProps) {
  const session = await auth();
  if (!session?.user?.email) return null;

  const email = session.user.email;
  const role = (session.user.role ?? 'guest') as Role;

  const params = await searchParams;
  const statusFilter = params.status ?? '';
  const limit = Math.max(1, parseInt(params.limit ?? '8', 10) || 8);

  const { items, nextCursor, total } = listMine(email, statusFilter, 0, limit);
  const canResolve = can(role, 'post:resolve');

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Tin đăng của tôi</h1>

      {/* Post form */}
      <PostForm action={createPostAction} />

      {/* Filter form */}
      <form method="GET" className="flex gap-3 mb-4 items-end">
        <div>
          <label htmlFor="status" className="block text-sm font-medium mb-1">Trạng thái</label>
          <select
            id="status"
            name="status"
            defaultValue={statusFilter}
            className="border rounded px-3 py-2"
          >
            {STATUS_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Lọc
        </button>
      </form>

      {/* Count */}
      <p className="text-gray-600 mb-4">
        Hiển thị {items.length} / {total} tin
      </p>

      {/* Table */}
      {items.length === 0 ? (
        <p className="text-gray-500">Chưa có tin nào.</p>
      ) : (
        <div className="bg-white rounded shadow-sm overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="text-left px-4 py-3">Tiêu đề</th>
                <th className="text-left px-4 py-3">Ngày</th>
                <th className="text-left px-4 py-3">Trạng thái</th>
                <th className="text-left px-4 py-3">Hành động</th>
              </tr>
            </thead>
            <tbody>
              {items.map((post) => (
                <tr key={post.id} className="border-t">
                  <td className="px-4 py-3">{post.title}</td>
                  <td className="px-4 py-3">{formatDate(post.date)}</td>
                  <td className="px-4 py-3">
                    <span className={`text-sm px-2 py-1 rounded ${
                      post.resolved
                        ? 'bg-purple-100 text-purple-700'
                        : post.status === 'pending'
                        ? 'bg-yellow-100 text-yellow-700'
                        : post.status === 'approved'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}>
                      {statusLabel(post.status, post.resolved)}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {canResolve && post.status === 'approved' && !post.resolved && (
                      <form action={resolvePostAction.bind(null, post.id)}>
                        <button
                          type="submit"
                          className="text-sm bg-purple-600 text-white px-3 py-1 rounded hover:bg-purple-700"
                        >
                          Đánh dấu đã nhận lại
                        </button>
                      </form>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Load more / All shown */}
      <div className="mt-4 text-center">
        {nextCursor !== null ? (
          <Link
            href={`/my-posts?${statusFilter ? `status=${encodeURIComponent(statusFilter)}&` : ''}limit=${limit + 8}`}
            className="text-blue-600 hover:underline"
          >
            Xem thêm
          </Link>
        ) : (
          <p className="text-gray-500">Đã hiển thị hết tin</p>
        )}
      </div>
    </div>
  );
}
