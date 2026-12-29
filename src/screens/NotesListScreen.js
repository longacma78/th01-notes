import React from 'react';
import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import NoteCard from '../components/NoteCard';

export default function NotesListScreen({ notes, onSelectNote, onCreateNote }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.heading}>Ghi chú của tôi</Text>
          <Text style={styles.subheading}>{notes.length} ghi chú</Text>
        </View>
        <Pressable onPress={onCreateNote} style={styles.addBtn}>
          <Text style={styles.addBtnText}>+ Thêm mới</Text>
        </Pressable>
      </View>

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <NoteCard note={item} onPress={onSelectNote} />
        )}
        contentContainerStyle={notes.length === 0 ? styles.emptyWrap : styles.list}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyTitle}>Chưa có ghi chú nào</Text>
            <Text style={styles.emptyDesc}>
              Nhấn "+ Thêm mới" để tạo ghi chú đầu tiên của bạn.
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 16, paddingTop: 12 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  heading: { fontSize: 22, fontWeight: '700', color: '#1e1b18' },
  subheading: { fontSize: 12, color: '#787067', marginTop: 2 },
  addBtn: {
    backgroundColor: '#b85d34',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
  },
  addBtnText: { color: '#ffffff', fontWeight: '600', fontSize: 13 },
  list: { paddingBottom: 24 },
  emptyWrap: { flexGrow: 1, justifyContent: 'center' },
  emptyBox: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e6dfd5',
    borderRadius: 14,
    padding: 24,
    alignItems: 'center',
  },
  emptyTitle: { fontSize: 15, fontWeight: '600', color: '#1e1b18' },
  emptyDesc: { fontSize: 13, color: '#787067', textAlign: 'center', marginTop: 6 },
});
