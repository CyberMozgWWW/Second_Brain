import { useState, useEffect, useCallback } from 'react';
import { Note, ParaCategory } from './types';
import {
  loadNotes,
  saveNotes,
  createNote,
  searchNotes,
  getNotesByCategory,
} from './store';
import Sidebar from './components/Sidebar';
import NoteList from './components/NoteList';
import NoteEditor from './components/NoteEditor';
import SearchModal from './components/SearchModal';
import Dashboard from './components/Dashboard';

function App() {
  const [notes, setNotes] = useState<Note[]>(() => loadNotes());
  const [selectedCategory, setSelectedCategory] = useState<ParaCategory | 'all' | 'favorites'>('all');
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showDashboard, setShowDashboard] = useState(true);

  // Persist notes
  useEffect(() => {
    saveNotes(notes);
  }, [notes]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
      if ((e.metaKey || e.ctrlKey) && e.key === 'n') {
        e.preventDefault();
        handleNewNote(selectedCategory === 'all' || selectedCategory === 'favorites' ? 'resources' : selectedCategory as ParaCategory);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCategory]);

  const filteredNotes = getNotesByCategory(notes, selectedCategory);

  const selectedNote = notes.find((n) => n.id === selectedNoteId) || null;

  const handleSelectNote = useCallback((id: string) => {
    setSelectedNoteId(id);
    setShowDashboard(false);
  }, []);

  const handleNewNote = useCallback((category: ParaCategory) => {
    const note = createNote({ category });
    setNotes((prev) => [note, ...prev]);
    setSelectedNoteId(note.id);
    setSelectedCategory(category);
    setShowDashboard(false);
  }, []);

  const handleUpdateNote = useCallback((updatedNote: Note) => {
    setNotes((prev) => prev.map((n) => (n.id === updatedNote.id ? updatedNote : n)));
  }, []);

  const handleDeleteNote = useCallback((id: string) => {
    setNotes((prev) => {
      const updated = prev.filter((n) => n.id !== id);
      // Also remove from linked notes
      return updated.map((n) => ({
        ...n,
        linkedNotes: n.linkedNotes.filter((lid) => lid !== id),
      }));
    });
    if (selectedNoteId === id) {
      setSelectedNoteId(null);
      setShowDashboard(true);
    }
  }, [selectedNoteId]);

  const handleToggleFavorite = useCallback((id: string) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isFavorite: !n.isFavorite, updatedAt: new Date().toISOString() } : n))
    );
  }, []);

  const handleTogglePin = useCallback((id: string) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isPinned: !n.isPinned, updatedAt: new Date().toISOString() } : n))
    );
  }, []);

  const handleLinkNote = useCallback((noteId: string, targetId: string) => {
    setNotes((prev) =>
      prev.map((n) => {
        if (n.id === noteId) {
          return { ...n, linkedNotes: [...n.linkedNotes, targetId], updatedAt: new Date().toISOString() };
        }
        if (n.id === targetId) {
          return { ...n, linkedNotes: [...n.linkedNotes, noteId], updatedAt: new Date().toISOString() };
        }
        return n;
      })
    );
  }, []);

  const handleSelectCategory = useCallback((cat: ParaCategory | 'all' | 'favorites') => {
    setSelectedCategory(cat);
    setSelectedNoteId(null);
    setShowDashboard(true);
  }, []);

  return (
    <div className="h-screen w-screen flex bg-gray-950 text-gray-100 overflow-hidden">
      {/* Sidebar */}
      <Sidebar
        selectedCategory={selectedCategory}
        onSelectCategory={handleSelectCategory}
        notes={notes}
        onNewNote={handleNewNote}
        onSearch={() => setSearchOpen(true)}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />

      {/* Note List */}
      <NoteList
        notes={filteredNotes}
        selectedNoteId={selectedNoteId}
        onSelectNote={handleSelectNote}
        onDeleteNote={handleDeleteNote}
        onToggleFavorite={handleToggleFavorite}
        onTogglePin={handleTogglePin}
        onNewNote={handleNewNote}
        currentCategory={selectedCategory}
      />

      {/* Main Content */}
      {showDashboard || !selectedNote ? (
        <Dashboard
          notes={notes}
          onSelectNote={handleSelectNote}
          onSelectCategory={handleSelectCategory}
          onNewNote={handleNewNote}
        />
      ) : (
        <NoteEditor
          note={selectedNote}
          allNotes={notes}
          onUpdate={handleUpdateNote}
          onToggleFavorite={handleToggleFavorite}
          onTogglePin={handleTogglePin}
          onLinkNote={handleLinkNote}
          onNavigate={handleSelectNote}
        />
      )}

      {/* Search Modal */}
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        notes={notes}
        onSelectNote={handleSelectNote}
      />
    </div>
  );
}

export default App;
