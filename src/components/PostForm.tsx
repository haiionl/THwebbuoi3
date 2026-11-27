'use client';

import { useActionState } from 'react';
import { type PostFormState } from '@/lib/post-validate';

interface PostFormProps {
  action: (prev: PostFormState, formData: FormData) => Promise<PostFormState>;
}

const KINDS = ['Thất lạc', 'Nhặt được'];
const CATEGORIES = ['Điện tử', 'Giấy tờ', 'Phụ kiện', 'Sách vở', 'Khác'];
const PLACES = ['Tòa A2', 'Tòa B1', 'Tòa C3', 'Thư viện'];
const CONTACT_TYPES = ['Zalo', 'SĐT', 'Email'];

const initialState: PostFormState = {
  errors: {},
  values: {},
};

export default function PostForm({ action }: PostFormProps) {
  const [state, formAction, isPending] = useActionState(action, initialState);

  // Key the form by state to force re-render with new defaultValues
  const formKey = JSON.stringify(state.values ?? {}) + String(state.ok ?? '');

  return (
    <div className="mb-8 p-4 border rounded-lg bg-white shadow-sm">
      <h2 className="text-xl font-semibold mb-4">Đăng tin mới</h2>
      <form action={formAction} key={formKey} className="space-y-4">
        {/* Tiêu đề */}
        <div>
          <label htmlFor="title" className="block font-medium mb-1">Tiêu đề</label>
          <input
            type="text"
            id="title"
            name="title"
            defaultValue={state.values?.title ?? ''}
            className="w-full border rounded px-3 py-2"
          />
          {state.errors.title && (
            <p role="alert" className="text-red-600 text-sm mt-1">{state.errors.title}</p>
          )}
        </div>

        {/* Loại tin */}
        <div>
          <label htmlFor="kind" className="block font-medium mb-1">Loại tin</label>
          <select
            id="kind"
            name="kind"
            defaultValue={state.values?.kind ?? ''}
            className="w-full border rounded px-3 py-2"
          >
            <option value="">-- Chọn --</option>
            {KINDS.map((k) => (
              <option key={k} value={k}>{k}</option>
            ))}
          </select>
          {state.errors.kind && (
            <p role="alert" className="text-red-600 text-sm mt-1">{state.errors.kind}</p>
          )}
        </div>

        {/* Danh mục */}
        <div>
          <label htmlFor="category" className="block font-medium mb-1">Danh mục</label>
          <select
            id="category"
            name="category"
            defaultValue={state.values?.category ?? ''}
            className="w-full border rounded px-3 py-2"
          >
            <option value="">-- Chọn --</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          {state.errors.category && (
            <p role="alert" className="text-red-600 text-sm mt-1">{state.errors.category}</p>
          )}
        </div>

        {/* Địa điểm */}
        <div>
          <label htmlFor="place" className="block font-medium mb-1">Địa điểm</label>
          <select
            id="place"
            name="place"
            defaultValue={state.values?.place ?? ''}
            className="w-full border rounded px-3 py-2"
          >
            <option value="">-- Chọn --</option>
            {PLACES.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
          {state.errors.place && (
            <p role="alert" className="text-red-600 text-sm mt-1">{state.errors.place}</p>
          )}
        </div>

        {/* Ngày */}
        <div>
          <label htmlFor="date" className="block font-medium mb-1">Ngày</label>
          <input
            type="date"
            id="date"
            name="date"
            defaultValue={state.values?.date ?? ''}
            className="w-full border rounded px-3 py-2"
          />
          {state.errors.date && (
            <p role="alert" className="text-red-600 text-sm mt-1">{state.errors.date}</p>
          )}
        </div>

        {/* Mô tả */}
        <div>
          <label htmlFor="description" className="block font-medium mb-1">Mô tả</label>
          <textarea
            id="description"
            name="description"
            rows={4}
            defaultValue={state.values?.description ?? ''}
            className="w-full border rounded px-3 py-2"
          />
          {state.errors.description && (
            <p role="alert" className="text-red-600 text-sm mt-1">{state.errors.description}</p>
          )}
        </div>

        {/* Loại liên hệ */}
        <div>
          <label htmlFor="contactType" className="block font-medium mb-1">Loại liên hệ</label>
          <select
            id="contactType"
            name="contactType"
            defaultValue={state.values?.contactType ?? 'Zalo'}
            className="w-full border rounded px-3 py-2"
          >
            {CONTACT_TYPES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          {state.errors.contactType && (
            <p role="alert" className="text-red-600 text-sm mt-1">{state.errors.contactType}</p>
          )}
        </div>

        {/* Thông tin liên hệ */}
        <div>
          <label htmlFor="contact" className="block font-medium mb-1">Thông tin liên hệ</label>
          <input
            type="text"
            id="contact"
            name="contact"
            defaultValue={state.values?.contact ?? ''}
            className="w-full border rounded px-3 py-2"
          />
          {state.errors.contact && (
            <p role="alert" className="text-red-600 text-sm mt-1">{state.errors.contact}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isPending ? 'Đang gửi...' : 'Đăng tin'}
        </button>

        {state.message && (
          <p className={`mt-2 text-sm ${state.ok ? 'text-green-600' : 'text-red-600'}`}>
            {state.message}
          </p>
        )}
      </form>
    </div>
  );
}
