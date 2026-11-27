export interface PostInput {
  title: string;
  kind: string;
  category: string;
  place: string;
  date: string;
  description: string;
  contactType: string;
  contact: string;
}

export type PostErrors = Partial<Record<keyof PostInput, string>>;

export interface PostFormState {
  errors: PostErrors;
  values: Partial<PostInput>;
  message?: string;
  ok?: boolean;
}

const VALID_KINDS = ['Thất lạc', 'Nhặt được'];
const VALID_CATEGORIES = ['Điện tử', 'Giấy tờ', 'Phụ kiện', 'Sách vở', 'Khác'];
const VALID_PLACES = ['Tòa A2', 'Tòa B1', 'Tòa C3', 'Thư viện'];

/** Returns today's date as YYYY-MM-DD */
export function today(): string {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

/**
 * Convert raw object or FormData into PostInput.
 * Missing fields become empty string, except contactType defaults to 'Zalo'.
 */
export function toPostInput(raw: FormData | Record<string, unknown>): PostInput {
  const get = (key: string): string => {
    if (raw instanceof FormData) {
      return (raw.get(key) as string) ?? '';
    }
    const val = (raw as Record<string, unknown>)[key];
    return typeof val === 'string' ? val : '';
  };

  return {
    title: get('title'),
    kind: get('kind'),
    category: get('category'),
    place: get('place'),
    date: get('date'),
    description: get('description'),
    contactType: get('contactType') || 'Zalo',
    contact: get('contact'),
  };
}

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const PHONE_RE = /^0\d{9}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validate PostInput. Returns PostErrors (empty object means valid).
 * Each field reports at most one error.
 */
export function validatePost(input: PostInput): PostErrors {
  const errors: PostErrors = {};

  // Title
  const title = input.title.trim();
  if (title.length < 5) {
    errors.title = 'Tiêu đề tối thiểu 5 ký tự';
  } else if (title.length > 80) {
    errors.title = 'Tiêu đề tối đa 80 ký tự';
  }

  // Kind
  if (!VALID_KINDS.includes(input.kind)) {
    errors.kind = 'Hãy chọn loại tin';
  }

  // Category
  if (!VALID_CATEGORIES.includes(input.category)) {
    errors.category = 'Hãy chọn danh mục';
  }

  // Place
  if (!VALID_PLACES.includes(input.place)) {
    errors.place = 'Hãy chọn địa điểm';
  }

  // Date
  if (!DATE_RE.test(input.date)) {
    errors.date = 'Hãy chọn ngày';
  } else if (input.date > today()) {
    errors.date = 'Ngày không được ở tương lai';
  }

  // Description
  if (input.description.trim().length < 20) {
    errors.description = 'Mô tả tối thiểu 20 ký tự';
  }

  // Contact (depends on contactType)
  switch (input.contactType) {
    case 'Zalo':
      if (!PHONE_RE.test(input.contact)) {
        errors.contact = 'Số Zalo gồm 10 chữ số, bắt đầu bằng 0';
      }
      break;
    case 'SĐT':
      if (!PHONE_RE.test(input.contact)) {
        errors.contact = 'Số điện thoại gồm 10 chữ số, bắt đầu bằng 0';
      }
      break;
    case 'Email':
      if (!EMAIL_RE.test(input.contact)) {
        errors.contact = 'Email không hợp lệ';
      }
      break;
    default:
      errors.contact = 'Hãy chọn loại liên hệ';
  }

  return errors;
}
