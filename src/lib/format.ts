/**
 * Format date from YYYY-MM-DD to dd/mm/yyyy
 */
export function formatDate(dateStr: string): string {
  const [year, month, day] = dateStr.split('-');
  return `${day}/${month}/${year}`;
}

/**
 * Map post status to Vietnamese label
 */
export function statusLabel(status: string, resolved: boolean): string {
  if (resolved) return 'Đã nhận lại';
  switch (status) {
    case 'pending':
      return 'Chờ duyệt';
    case 'approved':
      return 'Đang hiển thị';
    case 'hidden':
      return 'Đã ẩn';
    default:
      return status;
  }
}
