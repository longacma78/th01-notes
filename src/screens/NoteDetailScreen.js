import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';

export default function NoteDetailScreen({ note, onBack, onEdit, onDelete }) {
  const [confirming, setConfirming] = useState(false);

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <Pressable onPress={onBack} style={styles.backBtn}>
          <Text style={styles.backText}>← Danh sách</Text>
        </Pressable>
        <View style={styles.actions}>
          <Pressable onPress={onEdit} style={styles.editBtn}>
            <Text style={styles.editText}>Sửa</Text>
          </Pressable>
          <Pressable onPress={() => setConfirming(true)} style={styles.deleteBtn}>
            <Text style={styles.deleteText}>Xóa</Text>
          </Pressable>
        </View>
      </View>

      {confirming ? (
        <View style={styles.confirmBox}>
          <Text style={styles.confirmText}>Bạn có chắc muốn xóa ghi chú này?</Text>
          <View style={styles.confirmRow}>
            <Pressable
              onPress={() => setConfirming(false)}
              style={styles.confirmCancel}
            >
              <Text style={styles.confirmCancelText}>Hủy</Text>
            </Pressable>
            <Pressable onPress={onDelete} style={styles.confirmDelete}>
              <Text style={styles.confirmDeleteText}>Xác nhận xóa</Text>
            </Pressable>
          </View>
        </View>
      ) : null}

      <ScrollView style={styles.card}>
        <Text style={styles.meta}>Mã: {note.id} · {note.updatedAt}</Text>
        <Text style={styles.title}>{note.title}</Text>
        <Text style={styles.body}>
          {note.content || 'Ghi chú này chưa có nội dung chi tiết.'}
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 16, paddingTop: 12 },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  backBtn: { paddingVertical: 8, paddingRight: 10 },
  backText: { fontSize: 14, fontWeight: '600', color: '#b85d34' },
  actions: { flexDirection: 'row', gap: 8 },
  editBtn: {
    borderWidth: 1,
    borderColor: '#e6dfd5',
    backgroundColor: '#ffffff',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  editText: { fontSize: 13, fontWeight: '600', color: '#1e1b18' },
  deleteBtn: {
    backgroundColor: '#fdf0ef',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  deleteText: { fontSize: 13, fontWeight: '600', color: '#b4362d' },
  confirmBox: {
    backgroundColor: '#fdf0ef',
    borderWidth: 1,
    borderColor: '#f1c7c4',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    gap: 8,
  },
  confirmText: { fontSize: 13, fontWeight: '600', color: '#7c2d27' },
  confirmRow: { flexDirection: 'row', gap: 8 },
  confirmCancel: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e6dfd5',
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  confirmCancelText: { fontSize: 12, fontWeight: '600', color: '#534c45' },
  confirmDelete: {
    flex: 1,
    backgroundColor: '#b4362d',
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  confirmDeleteText: { fontSize: 12, fontWeight: '600', color: '#ffffff' },
  card: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e6dfd5',
    borderRadius: 14,
    padding: 18,
  },
  meta: { fontSize: 12, color: '#787067', marginBottom: 8 },
  title: { fontSize: 20, fontWeight: '700', color: '#1e1b18', marginBottom: 12 },
  body: { fontSize: 15, lineHeight: 23, color: '#3b3530' },
});
