import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import PostForm from './PostForm';
import { type PostFormState } from '@/lib/post-validate';

// Mock useActionState from React
vi.mock('react', async () => {
  const actual = await vi.importActual('react');
  return {
    ...actual,
    useActionState: (action: (...args: unknown[]) => unknown, initialState: PostFormState) => {
      const [state, setState] = (actual as typeof import('react')).useState(initialState);
      const formAction = async (formData: FormData) => {
        const result = await action(state, formData);
        setState(result as PostFormState);
      };
      return [state, formAction, false] as const;
    },
  };
});

describe('PostForm', () => {
  it('action trả errors thì lỗi hiện ra dưới đúng ô', async () => {
    const mockAction = vi.fn().mockResolvedValue({
      errors: {
        title: 'Tiêu đề tối thiểu 5 ký tự',
        kind: 'Hãy chọn loại tin',
        contact: 'Số Zalo gồm 10 chữ số, bắt đầu bằng 0',
      },
      values: { title: 'ab' },
    } satisfies PostFormState);

    render(<PostForm action={mockAction} />);
    const user = userEvent.setup();

    const submitBtn = screen.getByRole('button', { name: 'Đăng tin' });
    await user.click(submitBtn);

    expect(await screen.findByText('Tiêu đề tối thiểu 5 ký tự')).toBeInTheDocument();
    expect(screen.getByText('Hãy chọn loại tin')).toBeInTheDocument();
    expect(screen.getByText('Số Zalo gồm 10 chữ số, bắt đầu bằng 0')).toBeInTheDocument();

    // Errors should have role="alert"
    const alerts = screen.getAllByRole('alert');
    expect(alerts.length).toBeGreaterThanOrEqual(3);
  });

  it('điền hợp lệ thì action được gọi 1 lần và FormData có đúng kind, contactType, contact', async () => {
    const mockAction = vi.fn().mockResolvedValue({
      errors: {},
      values: {},
      message: 'Đã gửi tin, chờ kiểm duyệt',
      ok: true,
    } satisfies PostFormState);

    render(<PostForm action={mockAction} />);
    const user = userEvent.setup();

    // Fill in fields
    await user.type(screen.getByLabelText('Tiêu đề'), 'Mất tai nghe không dây');
    await user.selectOptions(screen.getByLabelText('Loại tin'), 'Thất lạc');
    await user.selectOptions(screen.getByLabelText('Danh mục'), 'Điện tử');
    await user.selectOptions(screen.getByLabelText('Địa điểm'), 'Thư viện');

    // Date - use type for date input
    const dateInput = screen.getByLabelText('Ngày');
    await user.type(dateInput, '2020-01-01');

    await user.type(
      screen.getByLabelText('Mô tả'),
      'Mô tả đủ dài để vượt qua yêu cầu tối thiểu 20 ký tự'
    );
    await user.selectOptions(screen.getByLabelText('Loại liên hệ'), 'Email');
    await user.type(screen.getByLabelText('Thông tin liên hệ'), 'test@example.com');

    await user.click(screen.getByRole('button', { name: 'Đăng tin' }));

    expect(mockAction).toHaveBeenCalledTimes(1);

    // Check the FormData (second argument)
    const formData = mockAction.mock.calls[0][1] as FormData;
    expect(formData.get('kind')).toBe('Thất lạc');
    expect(formData.get('contactType')).toBe('Email');
    expect(formData.get('contact')).toBe('test@example.com');
  });

  it('action trả message "Không có quyền" cùng values thì thông báo hiện ra và tiêu đề đã nhập vẫn còn', async () => {
    const mockAction = vi.fn().mockResolvedValue({
      errors: {},
      values: { title: 'Mất điện thoại' },
      message: 'Không có quyền',
      ok: false,
    } satisfies PostFormState);

    render(<PostForm action={mockAction} />);
    const user = userEvent.setup();

    await user.click(screen.getByRole('button', { name: 'Đăng tin' }));

    expect(await screen.findByText('Không có quyền')).toBeInTheDocument();

    // Title should still have the value
    const titleInput = screen.getByLabelText('Tiêu đề') as HTMLInputElement;
    expect(titleInput.defaultValue).toBe('Mất điện thoại');
  });

  it('mặc định Loại liên hệ là Zalo', () => {
    const mockAction = vi.fn().mockResolvedValue({ errors: {}, values: {} });
    render(<PostForm action={mockAction} />);

    const contactTypeSelect = screen.getByLabelText('Loại liên hệ') as HTMLSelectElement;
    expect(contactTypeSelect.value).toBe('Zalo');
  });
});
