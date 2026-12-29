import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';

export default function NoteFormScreen({ initialNote, onCancel, onSave }) {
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
    <View style={styles.container}>
      <Text style={styles.heading}>
        {initialNote ? 'Sửa ghi chú' : 'Tạo ghi chú mới'}
      </Text>

      <Text style={styles.label}>Tiêu đề *</Text>
      <TextInput
        value={title}
        onChangeText={(text) => {
          setTitle(text);
          if (error) setError('');
        }}
        placeholder="Nhập tiêu đề ghi chú..."
        style={[styles.input, error && styles.inputError]}
      />
      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      <Text style={styles.label}>Nội dung</Text>
      <TextInput
        value={content}
        onChangeText={setContent}
        placeholder="Nhập nội dung chi tiết..."
        multiline
        textAlignVertical="top"
        style={[styles.input, styles.textarea]}
      />

      <View style={styles.btnRow}>
        <Pressable onPress={onCancel} style={styles.cancelBtn}>
          <Text style={styles.cancelText}>Hủy</Text>
        </Pressable>
        <Pressable onPress={handleSubmit} style={styles.saveBtn}>
          <Text style={styles.saveText}>Lưu ghi chú</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 16, paddingTop: 12 },
  heading: { fontSize: 22, fontWeight: '700', color: '#1e1b18', marginBottom: 16 },
  label: { fontSize: 13, fontWeight: '600', color: '#534c45', marginBottom: 6, marginTop: 10 },
  input: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#d5cbbe',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#1e1b18',
  },
  inputError: { borderColor: '#b4362d' },
  errorText: { color: '#b4362d', fontSize: 12, marginTop: 5 },
  textarea: { minHeight: 150 },
  btnRow: { flexDirection: 'row', gap: 10, marginTop: 20 },
  cancelBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#d5cbbe',
    backgroundColor: '#ffffff',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  cancelText: { fontSize: 14, fontWeight: '600', color: '#534c45' },
  saveBtn: {
    flex: 1,
    backgroundColor: '#b85d34',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  saveText: { fontSize: 14, fontWeight: '600', color: '#ffffff' },
});
