import Link from 'next/link';
import { listPublicPosts } from '@/lib/posts';
import { formatDate } from '@/lib/format';

// SSR - reads searchParams per request
export const dynamic = 'force-dynamic';

interface PageProps {
  searchParams: Promise<{ search?: string; category?: string; sort?: string }>;
}

const CATEGORIES = ['Điện tử', 'Giấy tờ', 'Phụ kiện', 'Sách vở', 'Khác'];

export default async function PostsPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const search = params.search ?? '';
  const category = params.category ?? '';
  const sort = params.sort ?? '';

  const posts = listPublicPosts({ search, category, sort });

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Tin đăng</h1>

      {/* Filter form */}
      <form method="GET" className="flex flex-wrap gap-3 mb-6 p-4 bg-white rounded shadow-sm">
        <input
          type="text"
          name="search"
          placeholder="Tìm kiếm..."
          defaultValue={search}
          className="border rounded px-3 py-2 flex-1 min-w-48"
        />
        <select name="category" defaultValue={category} className="border rounded px-3 py-2">
          <option value="">Tất cả danh mục</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <select name="sort" defaultValue={sort} className="border rounded px-3 py-2">
          <option value="">Mới nhất</option>
          <option value="oldest">Cũ nhất</option>
        </select>
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Tìm
        </button>
      </form>

      <p className="text-gray-600 mb-4">Có {posts.length} tin đang hiển thị</p>

      {posts.length === 0 ? (
        <p className="text-gray-500">Không có tin nào.</p>
      ) : (
        <div className="grid gap-4">
          {posts.map((post) => (
            <Link
              key={post.id}
              href={`/posts/${post.id}`}
              className="block p-4 bg-white rounded shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-lg font-semibold">{post.title}</h2>
                  <p className="text-sm text-gray-500">
                    {post.kind} • {post.category} • {post.place} • {formatDate(post.date)}
                  </p>
                </div>
                <span className={`text-xs px-2 py-1 rounded ${
                  post.kind === 'Thất lạc' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
                }`}>
                  {post.kind}
                </span>
              </div>
              <p className="text-gray-600 mt-2 line-clamp-2">{post.description}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
