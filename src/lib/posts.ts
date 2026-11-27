import { db } from './db';
import { type Post } from '@/types';

/**
 * Get all approved, non-resolved public posts
 */
export function listPublicPosts(params?: {
  search?: string;
  category?: string;
  sort?: string;
}): Post[] {
  let posts = db.posts.filter((p) => p.status === 'approved' && !p.resolved);

  if (params?.search) {
    const q = params.search.toLowerCase();
    posts = posts.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }

  if (params?.category) {
    posts = posts.filter((p) => p.category === params.category);
  }

  if (params?.sort === 'oldest') {
    posts = [...posts].sort((a, b) => a.date.localeCompare(b.date));
  } else {
    // default newest first (by id descending, already in this order)
  }

  return posts;
}

/**
 * Get a single post by id
 */
export function getPost(id: number): Post | undefined {
  return db.posts.find((p) => p.id === id);
}

/**
 * Count public (approved, non-resolved) posts
 */
export function countPublicPosts(): number {
  return db.posts.filter((p) => p.status === 'approved' && !p.resolved).length;
}

/**
 * Approve a post (admin action)
 */
export function approvePost(id: number): boolean {
  const post = db.posts.find((p) => p.id === id);
  if (!post) return false;
  post.status = 'approved';
  return true;
}

/**
 * Hide a post (admin action)
 */
export function hidePost(id: number): boolean {
  const post = db.posts.find((p) => p.id === id);
  if (!post) return false;
  post.status = 'hidden';
  return true;
}
