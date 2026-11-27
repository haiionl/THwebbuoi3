import { db } from './db';
import { type Post } from '@/types';
import { type PostInput } from './post-validate';

type PostStatus = 'pending' | 'approved' | 'hidden';

/**
 * Parse status string. Only accepts pending, approved, hidden.
 * Returns the status or undefined if invalid (meaning no filter).
 */
export function parseStatus(v: string): PostStatus | undefined {
  if (v === 'pending' || v === 'approved' || v === 'hidden') return v;
  return undefined;
}

interface ListResult {
  items: Post[];
  nextCursor: number | null;
  total: number;
}

/**
 * List posts belonging to a specific user.
 * If status is empty or invalid, returns all posts of that user.
 */
export function listMine(
  email: string,
  status: string,
  cursor: number = 0,
  size: number = 8
): ListResult {
  const parsedStatus = parseStatus(status);

  const filtered = db.posts.filter(
    (p) => p.authorEmail === email && (!parsedStatus || p.status === parsedStatus)
  );

  const total = filtered.length;
  const items = filtered.slice(cursor, cursor + size);
  const nextCursor = cursor + size < total ? cursor + size : null;

  return { items, nextCursor, total };
}

/**
 * Submit a new post. Creates with status 'pending', resolved: false.
 * Appends contact info to description.
 * Returns the created post.
 */
export function submitPost(email: string, input: PostInput): Post {
  const contactLine = `\nLiên hệ: ${input.contactType} ${input.contact}`;
  const post: Post = {
    id: db.nextPostId,
    title: input.title.trim(),
    kind: input.kind,
    category: input.category,
    place: input.place,
    date: input.date,
    description: input.description.trim() + contactLine,
    status: 'pending',
    resolved: false,
    authorEmail: email,
  };

  db.posts.unshift(post);
  return post;
}

/**
 * Mark a post as resolved (received back).
 */
export function resolvePost(
  email: string,
  id: number
): 'ok' | 'not-found' | 'forbidden' | 'not-approved' {
  const post = db.posts.find((p) => p.id === id);
  if (!post) return 'not-found';
  if (post.authorEmail !== email) return 'forbidden';
  if (post.status !== 'approved') return 'not-approved';
  post.resolved = true;
  return 'ok';
}
