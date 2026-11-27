import { describe, it, expect } from 'vitest';
import { validatePost, toPostInput, today, type PostInput } from './post-validate';

function validInput(overrides: Partial<PostInput> = {}): PostInput {
  return {
    title: 'Mất điện thoại Samsung',
    kind: 'Thất lạc',
    category: 'Điện tử',
    place: 'Tòa A2',
    date: '2026-10-15',
    description: 'Mô tả đủ dài để vượt qua 20 ký tự yêu cầu tối thiểu nha',
    contactType: 'Zalo',
    contact: '0912345678',
    ...overrides,
  };
}

describe('validatePost', () => {
  it('tin hợp lệ trả object rỗng', () => {
    const errors = validatePost(validInput());
    expect(errors).toEqual({});
  });

  it('form trống báo đủ lỗi', () => {
    const input = toPostInput({});
    const errors = validatePost(input);
    expect(errors.title).toBe('Tiêu đề tối thiểu 5 ký tự');
    expect(errors.kind).toBe('Hãy chọn loại tin');
    expect(errors.category).toBe('Hãy chọn danh mục');
    expect(errors.place).toBe('Hãy chọn địa điểm');
    expect(errors.date).toBe('Hãy chọn ngày');
    expect(errors.description).toBe('Mô tả tối thiểu 20 ký tự');
    expect(errors.contact).toBe('Số Zalo gồm 10 chữ số, bắt đầu bằng 0');
  });

  it('ngày ở tương lai', () => {
    const errors = validatePost(validInput({ date: '2099-01-01' }));
    expect(errors.date).toBe('Ngày không được ở tương lai');
  });

  it('tiêu đề dưới 5 ký tự (sau khi trim)', () => {
    const errors = validatePost(validInput({ title: '  ab  ' }));
    expect(errors.title).toBe('Tiêu đề tối thiểu 5 ký tự');
  });

  it('tiêu đề trên 80 ký tự', () => {
    const errors = validatePost(validInput({ title: 'A'.repeat(81) }));
    expect(errors.title).toBe('Tiêu đề tối đa 80 ký tự');
  });

  it('loại tin không tồn tại', () => {
    const errors = validatePost(validInput({ kind: 'Lạ' }));
    expect(errors.kind).toBe('Hãy chọn loại tin');
  });

  it('liên hệ Email sai định dạng', () => {
    const errors = validatePost(validInput({ contactType: 'Email', contact: 'abc' }));
    expect(errors.contact).toBe('Email không hợp lệ');
  });

  it('liên hệ Email đúng định dạng thì hợp lệ', () => {
    const errors = validatePost(
      validInput({ contactType: 'Email', contact: 'test@example.com' })
    );
    expect(errors.contact).toBeUndefined();
  });

  it('liên hệ SĐT thiếu số', () => {
    const errors = validatePost(validInput({ contactType: 'SĐT', contact: '091234' }));
    expect(errors.contact).toBe('Số điện thoại gồm 10 chữ số, bắt đầu bằng 0');
  });

  it('loại liên hệ lạ', () => {
    const errors = validatePost(validInput({ contactType: 'Fax', contact: '123' }));
    expect(errors.contact).toBe('Hãy chọn loại liên hệ');
  });
});

describe('toPostInput', () => {
  it('thiếu trường thì thành chuỗi rỗng, riêng contactType mặc định Zalo', () => {
    const input = toPostInput({});
    expect(input.title).toBe('');
    expect(input.contactType).toBe('Zalo');
  });

  it('today() trả về đúng định dạng YYYY-MM-DD', () => {
    expect(today()).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});
