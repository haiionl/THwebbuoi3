import Link from 'next/link';
import { countPublicPosts } from '@/lib/posts';

// SSG + revalidatePath when data changes
export const dynamic = 'force-static';

export default function HomePage() {
  const count = countPublicPosts();

  return (
    <div className="text-center py-16">
      <h1 className="text-4xl font-bold mb-4">🔍 Tìm đồ thất lạc</h1>
      <p className="text-xl text-gray-600 mb-8">{count} tin đang hiển thị</p>
      <div className="flex justify-center gap-4">
        <Link
          href="/posts"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 text-lg"
        >
          Xem tin đăng
        </Link>
        <Link
          href="/my-posts"
          className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 text-lg"
        >
          Đăng tin
        </Link>
      </div>
    </div>
  );
}
