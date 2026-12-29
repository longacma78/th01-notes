import { createNote } from '../models/noteModel';

// SERVICE: Quản lý nguồn dữ liệu ban đầu và thao tác CRUD trên mảng ghi chú.
// Thử sửa nội dung trong getInitialNotes() để thấy giao diện tự cập nhật.
const SEED_NOTES = [
  {
    id: '1',
    title: 'Ôn tập useState & FlatList',
    content: 'Lưu danh sách ghi chú trong state và dùng keyExtractor duy nhất cho mỗi mục.',
    updatedAt: 'Hôm nay',
  },
  {
    id: '2',
    title: 'Phân tách Model / Service / Component / Screen',
    content: 'Theo hướng dẫn PC1 (Bài_2-0004): tách dữ liệu riêng khỏi giao diện để dễ bảo trì.',
    updatedAt: 'Hôm nay',
  },
];

export function getInitialNotes() {
  return SEED_NOTES.map((item) => ({ ...item }));
}

export function findNoteById(notes, noteId) {
  return notes.find((item) => item.id === noteId) || null;
}

export function addNote(notes, payload) {
  const newNote = createNote(payload);
  return {
    nextNotes: [newNote, ...notes],
    created: newNote,
  };
}

export function updateNote(notes, noteId, { title, content }) {
  const cleanTitle = title.trim();
  const cleanContent = (content || '').trim();
  return notes.map((item) =>
    item.id === noteId
      ? { ...item, title: cleanTitle, content: cleanContent, updatedAt: 'Vừa sửa' }
      : item
  );
}

export function deleteNote(notes, noteId) {
  return notes.filter((item) => item.id !== noteId);
}
