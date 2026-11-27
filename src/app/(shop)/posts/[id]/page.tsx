import { notFound } from 'next/navigation';
import { getPost, listPublicPosts } from '@/lib/posts';
import { formatDate } from '@/lib/format';

// ISR with revalidate
export const revalidate = 30;

export function generateStaticParams() {
  return listPublicPosts().map((post) => ({
    id: String(post.id),
  }));
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function PostDetailPage({ params }: PageProps) {
  const { id } = await params;
  const postId = parseInt(id, 10);
  if (isNaN(postId)) notFound();

  const post = getPost(postId);
  if (!post || post.status !== 'approved' || post.resolved) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    datePublished: post.date,
    description: post.description,
  };

  return (
    <div className="max-w-3xl mx-auto">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
      <div className="flex gap-3 mb-4 text-sm text-gray-500">
        <span className={`px-2 py-1 rounded ${
          post.kind === 'Thất lạc' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
        }`}>
          {post.kind}
        </span>
        <span>{post.category}</span>
        <span>📍 {post.place}</span>
        <span>📅 {formatDate(post.date)}</span>
      </div>
      <div className="bg-white p-6 rounded shadow-sm">
        <p className="whitespace-pre-wrap">{post.description}</p>
      </div>
    </div>
  );
}
