import { describe, it, expect } from 'vitest';
import { formatDate, statusLabel } from './format';

describe('formatDate', () => {
  it("formatDate('2026-11-05') → 05/11/2026", () => {
    expect(formatDate('2026-11-05')).toBe('05/11/2026');
  });
});

describe('statusLabel', () => {
  it('hiển thị đúng nhãn trạng thái tiếng Việt', () => {
    expect(statusLabel('approved', true)).toBe('Đã nhận lại');
    expect(statusLabel('pending', false)).toBe('Chờ duyệt');
    expect(statusLabel('approved', false)).toBe('Đang hiển thị');
    expect(statusLabel('hidden', false)).toBe('Đã ẩn');
    expect(statusLabel('other', false)).toBe('other');
  });
});
