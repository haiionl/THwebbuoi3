import { describe, it, expect, beforeEach } from 'vitest';
import { listMine, submitPost, resolvePost, parseStatus } from './my-posts';
import { db } from './db';

beforeEach(() => {
  db.reset();
});

describe('listMine', () => {
  it('sv01 có 27 tin, lần đầu 8 tin với nextCursor 8', () => {
    const result = listMine('sv01@school.edu', '', 0, 8);
    expect(result.total).toBe(27);
    expect(result.items.length).toBe(8);
    expect(result.nextCursor).toBe(8);
  });

  it('sv01 trang cuối (cursor 24) có 3 tin và nextCursor null', () => {
    const result = listMine('sv01@school.edu', '', 24, 8);
    expect(result.items.length).toBe(3);
    expect(result.nextCursor).toBeNull();
  });

  it('sv01 lọc pending còn 3', () => {
    const result = listMine('sv01@school.edu', 'pending', 0, 100);
    expect(result.total).toBe(3);
  });

  it('sv02 có 9 tin', () => {
    const result = listMine('sv02@school.edu', '', 0, 100);
    expect(result.total).toBe(9);
  });
});

describe('submitPost', () => {
  it('tạo tin pending, ghép liên hệ vào mô tả, nằm đầu mảng', () => {
    const input = {
      title: 'Mất tai nghe không dây',
      kind: 'Thất lạc',
      category: 'Điện tử',
      place: 'Thư viện',
      date: '2026-11-10',
      description: 'Mô tả đủ dài để vượt qua yêu cầu',
      contactType: 'Zalo',
      contact: '0912345678',
    };

    const post = submitPost('sv01@school.edu', input);

    expect(post.status).toBe('pending');
    expect(post.resolved).toBe(false);
    expect(post.description).toContain('\nLiên hệ: Zalo 0912345678');
    expect(db.posts[0].id).toBe(post.id);
  });
});

describe('resolvePost', () => {
  it('trả forbidden khi không phải tin của mình', () => {
    // Post id 1 belongs to sv01
    const result = resolvePost('sv02@school.edu', 1);
    expect(result).toBe('forbidden');
  });

  it('trả not-found khi id không tồn tại', () => {
    const result = resolvePost('sv01@school.edu', 99999);
    expect(result).toBe('not-found');
  });

  it('trả ok khi tin approved của mình', () => {
    // Find an approved post for sv01
    const approvedPost = db.posts.find(
      (p) => p.authorEmail === 'sv01@school.edu' && p.status === 'approved'
    );
    expect(approvedPost).toBeDefined();
    const result = resolvePost('sv01@school.edu', approvedPost!.id);
    expect(result).toBe('ok');
    expect(approvedPost!.resolved).toBe(true);
  });

  it('trả not-approved khi tin không ở trạng thái approved', () => {
    const pendingPost = db.posts.find(
      (p) => p.authorEmail === 'sv01@school.edu' && p.status === 'pending'
    );
    expect(pendingPost).toBeDefined();
    const result = resolvePost('sv01@school.edu', pendingPost!.id);
    expect(result).toBe('not-approved');
  });
});

describe('parseStatus', () => {
  it('chỉ nhận pending, approved, hidden', () => {
    expect(parseStatus('pending')).toBe('pending');
    expect(parseStatus('approved')).toBe('approved');
    expect(parseStatus('hidden')).toBe('hidden');
    expect(parseStatus('invalid')).toBeUndefined();
    expect(parseStatus('')).toBeUndefined();
  });
});
