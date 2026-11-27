import Link from 'next/link';

export default function ForbiddenPage() {
  return (
    <div className="text-center py-16">
      <h1 className="text-3xl font-bold mb-4">Không có quyền</h1>
      <p className="text-gray-600 mb-6">Bạn không có quyền truy cập trang này.</p>
      <Link href="/" className="text-blue-600 hover:underline">
        ← Về trang chủ
      </Link>
    </div>
  );
}
