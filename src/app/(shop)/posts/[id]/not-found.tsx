import Link from 'next/link';

export default function PostNotFound() {
  return (
    <div className="text-center py-16">
      <h1 className="text-3xl font-bold mb-4">Không tìm thấy tin đăng</h1>
      <p className="text-gray-600 mb-6">Tin đăng này không tồn tại hoặc đã bị ẩn.</p>
      <Link href="/posts" className="text-blue-600 hover:underline">
        ← Quay lại danh sách
      </Link>
    </div>
  );
}
