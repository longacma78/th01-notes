import React, { useState } from 'react';
import { SafeAreaView, StatusBar, StyleSheet, Platform } from 'react-native';
import {
  getInitialNotes,
  findNoteById,
  addNote,
  updateNote,
  deleteNote,
} from './src/services/notesService';
import NotesListScreen from './src/screens/NotesListScreen';
import NoteDetailScreen from './src/screens/NoteDetailScreen';
import NoteFormScreen from './src/screens/NoteFormScreen';

export default function App() {
  // State lưu danh sách ghi chú & màn hình đang hiển thị
  const [notes, setNotes] = useState(() => getInitialNotes());
  const [screen, setScreen] = useState('list'); // 'list' | 'detail' | 'form'
  const [selectedNoteId, setSelectedNoteId] = useState(null);
  const [editingNoteId, setEditingNoteId] = useState(null);

  const selectedNote = findNoteById(notes, selectedNoteId);
  const editingNote = findNoteById(notes, editingNoteId);

  const handleSelectNote = (noteId) => {
    setSelectedNoteId(noteId);
    setScreen('detail');
  };

  const handleOpenCreate = () => {
    setEditingNoteId(null);
    setScreen('form');
  };

  const handleOpenEdit = (noteId) => {
    setEditingNoteId(noteId);
    setScreen('form');
  };

  const handleSaveNote = ({ title, content }) => {
    if (!title.trim()) return;

    if (editingNoteId) {
      setNotes((prev) => updateNote(prev, editingNoteId, { title, content }));
      setSelectedNoteId(editingNoteId);
      setScreen('detail');
    } else {
      setNotes((prev) => {
        const { nextNotes } = addNote(prev, { title, content });
        return nextNotes;
      });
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
          onSelectNote={handleSelectNote}
          onCreateNote={handleOpenCreate}
        />
      )}
      {screen === 'detail' && selectedNote && (
        <NoteDetailScreen
          note={selectedNote}
          onBack={() => setScreen('list')}
          onEdit={() => handleOpenEdit(selectedNote.id)}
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
  container: {
    flex: 1,
    backgroundColor: '#faf8f4',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 0 : 0,
  },
});
