import { type Post } from '@/types';
import { seedPosts } from '@/data/posts';

// In-memory database
class Database {
  posts: Post[] = seedPosts.map((p) => ({ ...p }));
  private _nextId: number;

  constructor() {
    const maxId = this.posts.reduce((max, p) => Math.max(max, p.id), 0);
    this._nextId = maxId + 1;
  }

  get nextPostId(): number {
    return this._nextId++;
  }

  reset() {
    this.posts = seedPosts.map((p) => ({ ...p }));
    const maxId = this.posts.reduce((max, p) => Math.max(max, p.id), 0);
    this._nextId = maxId + 1;
  }
}

const globalForDb = globalThis as unknown as { __lostFoundDb?: Database };

export const db =
  globalForDb.__lostFoundDb ?? (globalForDb.__lostFoundDb = new Database());
