import React from 'react';
import { Pressable, Text, StyleSheet, View } from 'react-native';

export default function NoteCard({ note, onPress }) {
  return (
    <Pressable
      onPress={() => onPress(note.id)}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.headerRow}>
        <Text style={styles.title} numberOfLines={1}>
          {note.title}
        </Text>
        <Text style={styles.meta}>{note.updatedAt}</Text>
      </View>
      <Text style={styles.preview} numberOfLines={2}>
        {note.content || 'Chưa có nội dung'}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e6dfd5',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
  },
  pressed: { backgroundColor: '#f3efe8' },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  title: { flex: 1, fontSize: 15, fontWeight: '600', color: '#1e1b18' },
  meta: { fontSize: 11, color: '#787067' },
  preview: { fontSize: 13, lineHeight: 19, color: '#534c45' },
});
