import { type Post } from '@/types';

const kinds = ['Thất lạc', 'Nhặt được'];
const categories = ['Điện tử', 'Giấy tờ', 'Phụ kiện', 'Sách vở', 'Khác'];
const places = ['Tòa A2', 'Tòa B1', 'Tòa C3', 'Thư viện'];

// sv01: 27 posts total
// - 18 approved & resolved: false (including id: 2)
// - 3 pending & resolved: false
// - 3 hidden & resolved: false
// - 3 approved & resolved: true
const sv01Posts: Post[] = Array.from({ length: 27 }, (_, i) => {
  const id = i + 1;
  let status: Post['status'] = 'approved';
  let resolved = false;

  if (i >= 24) {
    status = 'pending'; // 25, 26, 27 -> 3 pending
  } else if (i >= 21) {
    status = 'hidden'; // 22, 23, 24 -> 3 hidden
  } else if (i >= 18) {
    status = 'approved';
    resolved = true; // 19, 20, 21 -> 3 resolved
  }

  return {
    id,
    title: `${kinds[i % 2]} ${categories[i % 5].toLowerCase()} #${id}`,
    kind: kinds[i % 2],
    category: categories[i % 5],
    place: places[i % 4],
    date: `2026-${String((i % 11) + 1).padStart(2, '0')}-${String((i % 28) + 1).padStart(2, '0')}`,
    description: `Mô tả chi tiết cho tin đăng số ${id}, đây là tin của sv01.\nLiên hệ: Zalo 0912345678`,
    status,
    resolved,
    authorEmail: 'sv01@school.edu',
  };
});

// Post #2 specifically: "Nhặt được ví da màu nâu" (approved, not resolved)
sv01Posts[1] = {
  id: 2,
  title: 'Nhặt được ví da màu nâu',
  kind: 'Nhặt được',
  category: 'Phụ kiện',
  place: 'Thư viện',
  date: '2026-10-15',
  description: 'Nhặt được ví da màu nâu ở thư viện tầng 2, có CCCD bên trong.\nLiên hệ: Zalo 0912345678',
  status: 'approved',
  resolved: false,
  authorEmail: 'sv01@school.edu',
};

// sv02: 9 posts total
// - 6 approved & resolved: false
// - 2 pending & resolved: false
// - 1 hidden & resolved: false
const sv02Posts: Post[] = Array.from({ length: 9 }, (_, i) => {
  const id = 28 + i;
  let status: Post['status'] = 'approved';
  if (i === 6 || i === 7) status = 'pending';
  if (i === 8) status = 'hidden';

  return {
    id,
    title: `${kinds[i % 2]} ${categories[i % 5].toLowerCase()} #${id}`,
    kind: kinds[i % 2],
    category: categories[i % 5],
    place: places[i % 4],
    date: `2026-${String((i % 11) + 1).padStart(2, '0')}-${String((i % 28) + 1).padStart(2, '0')}`,
    description: `Mô tả chi tiết cho tin đăng số ${id}, đây là tin của sv02.\nLiên hệ: SĐT 0987654321`,
    status,
    resolved: false,
    authorEmail: 'sv02@school.edu',
  };
});

// Order sv01 so post #2 appears on the first page of /my-posts, while keeping newest posts first
const sv01Ordered = [
  sv01Posts[1],
  ...sv01Posts.filter((_, idx) => idx !== 1).reverse(),
];

// Total public (approved && !resolved): 18 (sv01) + 6 (sv02) = 24
export const seedPosts: Post[] = [...sv02Posts.reverse(), ...sv01Ordered];
