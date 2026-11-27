'use server';

import { revalidatePath } from 'next/cache';
import { auth } from '@/auth';
import { can } from '@/lib/permissions';
import { toPostInput, validatePost, type PostFormState } from '@/lib/post-validate';
import { submitPost, resolvePost } from '@/lib/my-posts';
import { type Role } from '@/types';

export async function createPostAction(
  prevState: PostFormState,
  formData: FormData
): Promise<PostFormState> {
  const session = await auth();
  const input = toPostInput(formData);
  const role = (session?.user?.role ?? 'guest') as Role;

  if (!session?.user?.email || !can(role, 'post:create')) {
    return {
      errors: {},
      values: input,
      message: 'Không có quyền',
      ok: false,
    };
  }

  const errors = validatePost(input);
  if (Object.keys(errors).length > 0) {
    return { errors, values: input };
  }

  submitPost(session.user.email, input);
  revalidatePath('/my-posts');

  return {
    errors: {},
    values: {},
    message: 'Đã gửi tin, chờ kiểm duyệt',
    ok: true,
  };
}

export async function resolvePostAction(id: number): Promise<void> {
  const session = await auth();
  const role = (session?.user?.role ?? 'guest') as Role;
  if (!session?.user?.email || !can(role, 'post:resolve')) {
    throw new Error('Không có quyền');
  }

  const result = resolvePost(session.user.email, id);
  if (result === 'ok') {
    revalidatePath('/my-posts');
    revalidatePath('/posts');
    revalidatePath('/');
    revalidatePath(`/posts/${id}`);
  }
}
