import { describe, it, expect } from 'vitest';
import { can } from './permissions';

describe('permissions', () => {
  it('khách chỉ có quyền post:view', () => {
    expect(can('guest', 'post:view')).toBe(true);
    expect(can('guest', 'post:create')).toBe(false);
    expect(can('guest', 'post:resolve')).toBe(false);
    expect(can('guest', 'post:moderate')).toBe(false);
  });

  it('member đăng tin và đánh dấu đã nhận lại được nhưng không post:moderate', () => {
    expect(can('member', 'post:view')).toBe(true);
    expect(can('member', 'post:create')).toBe(true);
    expect(can('member', 'post:resolve')).toBe(true);
    expect(can('member', 'post:moderate')).toBe(false);
  });

  it('admin kiểm duyệt được nhưng không post:create', () => {
    expect(can('admin', 'post:view')).toBe(true);
    expect(can('admin', 'post:moderate')).toBe(true);
    expect(can('admin', 'post:create')).toBe(false);
    expect(can('admin', 'post:resolve')).toBe(false);
  });
});
