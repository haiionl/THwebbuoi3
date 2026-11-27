export type Role = 'guest' | 'member' | 'admin';

export interface Post {
  id: number;
  title: string;
  kind: string;
  category: string;
  place: string;
  date: string;
  description: string;
  status: 'pending' | 'approved' | 'hidden';
  resolved: boolean;
  authorEmail: string;
}

export type Permission =
  | 'post:view'
  | 'post:create'
  | 'post:resolve'
  | 'post:moderate';
