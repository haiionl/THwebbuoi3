import { describe, it, expect, vi, beforeEach } from 'vitest';
import { createPostAction } from './actions';
import { db } from '@/lib/db';

const mockAuth = vi.fn();
const mockRevalidatePath = vi.fn();

vi.mock('@/auth', () => ({
  auth: () => mockAuth(),
}));

vi.mock('next/cache', () => ({
  revalidatePath: (...args: unknown[]) => mockRevalidatePath(...args),
}));

function buildValidFormData(): FormData {
  const fd = new FormData();
  fd.set('title', 'Mất tai nghe không dây');
  fd.set('kind', 'Thất lạc');
  fd.set('category', 'Khác');
  fd.set('place', 'Thư viện');
  fd.set('date', '2026-11-10');
  fd.set('description', 'Mô tả đủ dài trên hai mươi ký tự để hợp lệ');
  fd.set('contactType', 'Zalo');
  fd.set('contact', '0912345678');
  return fd;
}

beforeEach(() => {
  db.reset();
  vi.clearAllMocks();
});

describe('createPostAction', () => {
  it('member gửi hợp lệ thì thành công và revalidatePath', async () => {
    mockAuth.mockResolvedValue({
      user: { email: 'sv01@school.edu', name: 'Sinh viên 01', role: 'member' },
    });

    const result = await createPostAction({ errors: {}, values: {} }, buildValidFormData());

    expect(result.ok).toBe(true);
    expect(result.message).toBe('Đã gửi tin, chờ kiểm duyệt');
    expect(result.values).toEqual({});
    expect(mockRevalidatePath).toHaveBeenCalledWith('/my-posts');
    expect(db.posts[0].title).toBe('Mất tai nghe không dây');
  });

  it('admin gửi thì nhận "Không có quyền" và giữ nguyên values', async () => {
    mockAuth.mockResolvedValue({
      user: { email: 'admin@school.edu', name: 'Quản trị viên', role: 'admin' },
    });

    const result = await createPostAction({ errors: {}, values: {} }, buildValidFormData());

    expect(result.ok).toBe(false);
    expect(result.message).toBe('Không có quyền');
    expect(result.values.title).toBe('Mất tai nghe không dây');
    expect(mockRevalidatePath).not.toHaveBeenCalled();
  });
});
