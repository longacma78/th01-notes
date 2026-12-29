/*
 * TH01 — Bản chạy nhanh 1 file trên Expo Snack (https://snack.expo.dev)
 * Phân chia nhóm đúng hướng dẫn PC1 (Bài_2-0004):
 *   1. MODEL     -> createNote()
 *   2. SERVICE   -> getInitialNotes(), findNoteById(), addNote(), updateNote(), deleteNote()
 *   3. COMPONENT -> NoteCard
 *   4. SCREENS   -> NotesListScreen, NoteDetailScreen, NoteFormScreen
 *   5. APP       -> App() điều phối state & chuyển màn hình
 */

import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
  ScrollView,
  StatusBar,
  Platform,
  StyleSheet,
} from 'react-native';

// ================= 1. MODEL =================
function createNote({ title, content, updatedAt = 'Vừa tạo' }) {
  return {
    id: String(Date.now()),
    title: title.trim(),
    content: (content || '').trim(),
    updatedAt,
  };
}

// ================= 2. SERVICE =================
// Thử sửa dữ liệu trong SEED_NOTES để kiểm tra giao diện tự cập nhật!
const SEED_NOTES = [
  {
    id: '1',
    title: 'Ôn tập useState & FlatList',
    content: 'Lưu danh sách ghi chú trong state và dùng keyExtractor duy nhất cho mỗi mục.',
    updatedAt: 'Hôm nay',
  },
  {
    id: '2',
    title: 'Phân chia chức năng (Bài_2-0004)',
    content: 'Tách rõ Model, Service, Component và Screens ngay từ đầu để dễ chuyển sang dự án nhiều tệp.',
    updatedAt: 'Hôm nay',
  },
];

const getInitialNotes = () => SEED_NOTES.map((n) => ({ ...n }));
const findNoteById = (notes, id) => notes.find((n) => n.id === id) || null;
const addNote = (notes, payload) => {
  const newNote = createNote(payload);
  return [newNote, ...notes];
};
const updateNote = (notes, id, { title, content }) =>
  notes.map((item) =>
    item.id === id
      ? { ...item, title: title.trim(), content: (content || '').trim(), updatedAt: 'Vừa sửa' }
      : item
  );
const deleteNote = (notes, id) => notes.filter((item) => item.id !== id);

// ================= 3. COMPONENT (tái sử dụng) =================
function NoteCard({ note, onPress }) {
  return (
    <Pressable
      onPress={() => onPress(note.id)}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <View style={styles.cardHeader}>
        <Text style={styles.cardTitle} numberOfLines={1}>{note.title}</Text>
        <Text style={styles.cardMeta}>{note.updatedAt}</Text>
      </View>
      <Text style={styles.cardPreview} numberOfLines={2}>
        {note.content || 'Chưa có nội dung'}
      </Text>
    </Pressable>
  );
}

// ================= 4. SCREENS =================
function NotesListScreen({ notes, onSelectNote, onCreateNote }) {
  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <View>
          <Text style={styles.heading}>Ghi chú của tôi</Text>
          <Text style={styles.subheading}>{notes.length} ghi chú</Text>
        </View>
        <Pressable onPress={onCreateNote} style={styles.primaryBtn}>
          <Text style={styles.primaryBtnText}>+ Thêm mới</Text>
        </Pressable>
      </View>

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <NoteCard note={item} onPress={onSelectNote} />}
        contentContainerStyle={notes.length === 0 ? styles.emptyWrap : { paddingBottom: 24 }}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyTitle}>Chưa có ghi chú nào</Text>
            <Text style={styles.emptyDesc}>Nhấn "+ Thêm mới" để tạo ghi chú đầu tiên.</Text>
          </View>
        }
      />
    </View>
  );
}

function NoteDetailScreen({ note, onBack, onEdit, onDelete }) {
  const [confirming, setConfirming] = useState(false);

  return (
    <View style={styles.screen}>
      <View style={styles.topBar}>
        <Pressable onPress={onBack} style={{ paddingVertical: 8 }}>
          <Text style={styles.backText}>← Danh sách</Text>
        </Pressable>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <Pressable onPress={onEdit} style={styles.secondaryBtn}>
            <Text style={styles.secondaryBtnText}>Sửa</Text>
          </Pressable>
          <Pressable onPress={() => setConfirming(true)} style={styles.dangerSoftBtn}>
            <Text style={styles.dangerSoftText}>Xóa</Text>
          </Pressable>
        </View>
      </View>

      {confirming ? (
        <View style={styles.confirmBox}>
          <Text style={styles.confirmText}>Bạn có chắc muốn xóa ghi chú này?</Text>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <Pressable onPress={() => setConfirming(false)} style={[styles.secondaryBtn, { flex: 1, alignItems: 'center' }]}>
              <Text style={styles.secondaryBtnText}>Hủy</Text>
            </Pressable>
            <Pressable onPress={onDelete} style={styles.dangerBtn}>
              <Text style={styles.primaryBtnText}>Xác nhận xóa</Text>
            </Pressable>
          </View>
        </View>
      ) : null}

      <ScrollView style={styles.detailCard}>
        <Text style={styles.cardMeta}>Mã: {note.id} · {note.updatedAt}</Text>
        <Text style={styles.detailTitle}>{note.title}</Text>
        <Text style={styles.detailBody}>
          {note.content || 'Ghi chú này chưa có nội dung chi tiết.'}
        </Text>
      </ScrollView>
    </View>
  );
}

function NoteFormScreen({ initialNote, onCancel, onSave }) {
  const [title, setTitle] = useState(initialNote ? initialNote.title : '');
  const [content, setContent] = useState(initialNote ? initialNote.content : '');
  const [error, setError] = useState('');

  const handleSubmit = () => {
    if (!title.trim()) {
      setError('Vui lòng nhập tiêu đề ghi chú trước khi lưu.');
      return;
    }
    setError('');
    onSave({ title, content });
  };

  return (
    <View style={styles.screen}>
      <Text style={styles.heading}>{initialNote ? 'Sửa ghi chú' : 'Tạo ghi chú mới'}</Text>
      <Text style={styles.label}>Tiêu đề *</Text>
      <TextInput
        value={title}
        onChangeText={(t) => { setTitle(t); if (error) setError(''); }}
        placeholder="Nhập tiêu đề ghi chú..."
        style={[styles.input, error && { borderColor: '#b4362d' }]}
      />
      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      <Text style={styles.label}>Nội dung</Text>
      <TextInput
        value={content}
        onChangeText={setContent}
        placeholder="Nhập nội dung chi tiết..."
        multiline
        textAlignVertical="top"
        style={[styles.input, { minHeight: 140 }]}
      />

      <View style={{ flexDirection: 'row', gap: 10, marginTop: 20 }}>
        <Pressable onPress={onCancel} style={[styles.secondaryBtn, { flex: 1, alignItems: 'center', paddingVertical: 12 }]}>
          <Text style={styles.secondaryBtnText}>Hủy</Text>
        </Pressable>
        <Pressable onPress={handleSubmit} style={[styles.primaryBtn, { flex: 1, alignItems: 'center', paddingVertical: 12 }]}>
          <Text style={styles.primaryBtnText}>Lưu ghi chú</Text>
        </Pressable>
      </View>
    </View>
  );
}

// ================= 5. APP (điều phối state & chuyển màn hình) =================
export default function App() {
  const [notes, setNotes] = useState(() => getInitialNotes());
  const [screen, setScreen] = useState('list'); // 'list' | 'detail' | 'form'
  const [selectedNoteId, setSelectedNoteId] = useState(null);
  const [editingNoteId, setEditingNoteId] = useState(null);

  const selectedNote = findNoteById(notes, selectedNoteId);
  const editingNote = findNoteById(notes, editingNoteId);

  const handleSaveNote = ({ title, content }) => {
    if (editingNoteId) {
      setNotes((prev) => updateNote(prev, editingNoteId, { title, content }));
      setSelectedNoteId(editingNoteId);
      setScreen('detail');
    } else {
      setNotes((prev) => addNote(prev, { title, content }));
      setScreen('list');
    }
    setEditingNoteId(null);
  };

  const handleDeleteNote = (noteId) => {
    setNotes((prev) => deleteNote(prev, noteId));
    setSelectedNoteId(null);
    setScreen('list');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      {screen === 'list' && (
        <NotesListScreen
          notes={notes}
          onSelectNote={(id) => { setSelectedNoteId(id); setScreen('detail'); }}
          onCreateNote={() => { setEditingNoteId(null); setScreen('form'); }}
        />
      )}
      {screen === 'detail' && selectedNote && (
        <NoteDetailScreen
          note={selectedNote}
          onBack={() => setScreen('list')}
          onEdit={() => { setEditingNoteId(selectedNote.id); setScreen('form'); }}
          onDelete={() => handleDeleteNote(selectedNote.id)}
        />
      )}
      {screen === 'form' && (
        <NoteFormScreen
          initialNote={editingNote}
          onCancel={() => setScreen(editingNote ? 'detail' : 'list')}
          onSave={handleSaveNote}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#faf8f4', paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 0 : 0 },
  screen: { flex: 1, paddingHorizontal: 16, paddingTop: 12 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  heading: { fontSize: 22, fontWeight: '700', color: '#1e1b18' },
  subheading: { fontSize: 12, color: '#787067', marginTop: 2 },
  backText: { fontSize: 14, fontWeight: '600', color: '#b85d34' },
  primaryBtn: { backgroundColor: '#b85d34', paddingHorizontal: 14, paddingVertical: 10, borderRadius: 10 },
  primaryBtnText: { color: '#ffffff', fontWeight: '600', fontSize: 13 },
  secondaryBtn: { backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#d5cbbe', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8 },
  secondaryBtnText: { color: '#1e1b18', fontWeight: '600', fontSize: 13 },
  dangerSoftBtn: { backgroundColor: '#fdf0ef', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8 },
  dangerSoftText: { color: '#b4362d', fontWeight: '600', fontSize: 13 },
  dangerBtn: { flex: 1, backgroundColor: '#b4362d', paddingVertical: 8, borderRadius: 8, alignItems: 'center' },
  card: { backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#e6dfd5', borderRadius: 12, padding: 14, marginBottom: 10 },
  cardPressed: { backgroundColor: '#f3efe8' },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 6 },
  cardTitle: { flex: 1, fontSize: 15, fontWeight: '600', color: '#1e1b18' },
  cardMeta: { fontSize: 11, color: '#787067' },
  cardPreview: { fontSize: 13, lineHeight: 19, color: '#534c45' },
  detailCard: { flex: 1, backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#e6dfd5', borderRadius: 14, padding: 18 },
  detailTitle: { fontSize: 20, fontWeight: '700', color: '#1e1b18', marginVertical: 10 },
  detailBody: { fontSize: 15, lineHeight: 23, color: '#3b3530' },
  confirmBox: { backgroundColor: '#fdf0ef', borderWidth: 1, borderColor: '#f1c7c4', borderRadius: 12, padding: 12, marginBottom: 12, gap: 8 },
  confirmText: { fontSize: 13, fontWeight: '600', color: '#7c2d27' },
  label: { fontSize: 13, fontWeight: '600', color: '#534c45', marginBottom: 6, marginTop: 10 },
  input: { backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#d5cbbe', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 10, fontSize: 14, color: '#1e1b18' },
  errorText: { color: '#b4362d', fontSize: 12, marginTop: 5 },
  emptyWrap: { flexGrow: 1, justifyContent: 'center' },
  emptyBox: { backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#e6dfd5', borderRadius: 14, padding: 24, alignItems: 'center' },
  emptyTitle: { fontSize: 15, fontWeight: '600', color: '#1e1b18' },
  emptyDesc: { fontSize: 13, color: '#787067', textAlign: 'center', marginTop: 6 },
});
