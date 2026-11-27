'use server';

import { revalidatePath } from 'next/cache';
import { auth } from '@/auth';
import { can } from '@/lib/permissions';
import { approvePost, hidePost } from '@/lib/posts';
import { type Role } from '@/types';

export async function adminAction(id: number, action: 'approve' | 'hide'): Promise<void> {
  const session = await auth();
  const role = (session?.user?.role ?? 'guest') as Role;
  if (!session?.user?.email || !can(role, 'post:moderate')) {
    throw new Error('Không có quyền');
  }

  if (action === 'approve') {
    approvePost(id);
  } else {
    hidePost(id);
  }

  revalidatePath('/admin');
  revalidatePath('/my-posts');
  revalidatePath('/posts');
  revalidatePath('/');
  revalidatePath(`/posts/${id}`);
}
