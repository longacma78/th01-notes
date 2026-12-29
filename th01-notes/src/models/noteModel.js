// MODEL: Định nghĩa cấu trúc dữ liệu của một ghi chú
export function createNote({ title, content, updatedAt = 'Vừa tạo' }) {
  return {
    id: String(Date.now()),
    title: title.trim(),
    content: (content || '').trim(),
    updatedAt,
  };
}
