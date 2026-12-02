import { Note, ParaCategory } from '../types';
import {
  Plus,
  Star,
  MoreHorizontal,
  Clock,
  Tag,
  Link2,
  Pin,
  Trash2,
  ArrowUpRight,
  FileText,
  Zap,
} from 'lucide-react';
import { useState } from 'react';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';

interface NoteListProps {
  notes: Note[];
  selectedNoteId: string | null;
  onSelectNote: (id: string) => void;
  onDeleteNote: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  onTogglePin: (id: string) => void;
  onNewNote: (category: ParaCategory) => void;
  currentCategory: ParaCategory | 'all' | 'favorites';
}

export default function NoteList({
  notes,
  selectedNoteId,
  onSelectNote,
  onDeleteNote,
  onToggleFavorite,
  onTogglePin,
  onNewNote,
  currentCategory,
}: NoteListProps) {
  const [menuOpenId, setMenuOpenId] = useState<string | null>(null);

  const pinnedNotes = notes.filter((n) => n.isPinned);
  const unpinnedNotes = notes.filter((n) => !n.isPinned);

  const getCategoryLabel = () => {
    switch (currentCategory) {
      case 'all': return 'Все заметки';
      case 'favorites': return 'Избранное';
      case 'projects': return 'Проекты';
      case 'areas': return 'Области';
      case 'resources': return 'Ресурсы';
      case 'archives': return 'Архив';
    }
  };

  const getCategoryColor = () => {
    switch (currentCategory) {
      case 'projects': return 'from-indigo-500 to-blue-500';
      case 'areas': return 'from-emerald-500 to-teal-500';
      case 'resources': return 'from-amber-500 to-orange-500';
      case 'archives': return 'from-gray-500 to-gray-600';
      case 'favorites': return 'from-yellow-500 to-amber-500';
      default: return 'from-indigo-500 to-purple-500';
    }
  };

  const renderNote = (note: Note) => (
    <div
      key={note.id}
      onClick={() => onSelectNote(note.id)}
      className={`group relative p-3.5 rounded-xl cursor-pointer transition-all duration-200 border ${
        selectedNoteId === note.id
          ? 'bg-indigo-500/10 border-indigo-500/30 shadow-lg shadow-indigo-500/5'
          : 'bg-gray-800/30 border-gray-800 hover:bg-gray-800/60 hover:border-gray-700'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className={`text-sm font-medium leading-snug line-clamp-2 ${
          selectedNoteId === note.id ? 'text-white' : 'text-gray-200'
        }`}>
          {note.title || 'Без названия'}
        </h3>
        <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
          <button
            onClick={(e) => { e.stopPropagation(); onTogglePin(note.id); }}
            className={`p-1 rounded ${note.isPinned ? 'text-yellow-400' : 'text-gray-500 hover:text-gray-300'}`}
          >
            <Pin size={12} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onToggleFavorite(note.id); }}
            className={`p-1 rounded ${note.isFavorite ? 'text-yellow-400' : 'text-gray-500 hover:text-gray-300'}`}
          >
            <Star size={12} />
          </button>
          <div className="relative">
            <button
              onClick={(e) => { e.stopPropagation(); setMenuOpenId(menuOpenId === note.id ? null : note.id); }}
              className="p-1 rounded text-gray-500 hover:text-gray-300"
            >
              <MoreHorizontal size={12} />
            </button>
            {menuOpenId === note.id && (
              <div className="absolute right-0 top-6 z-50 w-36 bg-gray-800 border border-gray-700 rounded-lg shadow-xl py-1">
                <button
                  onClick={(e) => { e.stopPropagation(); onDeleteNote(note.id); setMenuOpenId(null); }}
                  className="w-full flex items-center gap-2 px-3 py-1.5 text-xs text-red-400 hover:bg-gray-700"
                >
                  <Trash2 size={12} />
                  Удалить
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <p className="text-xs text-gray-500 mt-1.5 line-clamp-2 leading-relaxed">
        {note.content.replace(/[#*`>\-\[\]]/g, '').substring(0, 120) || 'Пустая заметка...'}
      </p>

      <div className="flex items-center gap-2 mt-2.5 flex-wrap">
        <span className="flex items-center gap-1 text-[10px] text-gray-600">
          <Clock size={10} />
          {format(new Date(note.updatedAt), 'd MMM', { locale: ru })}
        </span>
        {note.tags.length > 0 && (
          <span className="flex items-center gap-1 text-[10px] text-gray-600">
            <Tag size={10} />
            {note.tags.slice(0, 2).join(', ')}
            {note.tags.length > 2 && ` +${note.tags.length - 2}`}
          </span>
        )}
        {note.linkedNotes.length > 0 && (
          <span className="flex items-center gap-1 text-[10px] text-gray-600">
            <Link2 size={10} />
            {note.linkedNotes.length}
          </span>
        )}
      </div>

      {note.isPinned && (
        <div className="absolute top-2 right-2">
          <Pin size={10} className="text-yellow-400/60" />
        </div>
      )}
    </div>
  );

  return (
    <div className="w-80 border-r border-gray-800 flex flex-col h-full bg-gray-900/30">
      {/* Header */}
      <div className="p-4 border-b border-gray-800">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${getCategoryColor()}`} />
            <h2 className="text-sm font-semibold text-white">{getCategoryLabel()}</h2>
            <span className="text-xs text-gray-500 bg-gray-800 px-1.5 py-0.5 rounded-full">{notes.length}</span>
          </div>
          <button
            onClick={() => onNewNote(currentCategory === 'all' || currentCategory === 'favorites' ? 'resources' : currentCategory as ParaCategory)}
            className="p-1.5 rounded-lg bg-indigo-500/20 text-indigo-400 hover:bg-indigo-500/30 transition-colors"
          >
            <Plus size={14} />
          </button>
        </div>
      </div>

      {/* Notes */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {notes.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center px-4">
            <div className="w-16 h-16 rounded-2xl bg-gray-800 flex items-center justify-center mb-4">
              <FileText size={24} className="text-gray-600" />
            </div>
            <p className="text-sm text-gray-400 mb-1">Заметок пока нет</p>
            <p className="text-xs text-gray-600 mb-4">Создайте первую заметку, чтобы начать</p>
            <button
              onClick={() => onNewNote(currentCategory === 'all' || currentCategory === 'favorites' ? 'resources' : currentCategory as ParaCategory)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-500/20 text-indigo-400 text-xs hover:bg-indigo-500/30 transition-colors"
            >
              <Plus size={12} />
              Создать
            </button>
          </div>
        ) : (
          <>
            {pinnedNotes.length > 0 && (
              <div className="mb-3">
                <p className="text-[10px] uppercase tracking-wider text-gray-600 font-semibold px-1 mb-2 flex items-center gap-1">
                  <Pin size={10} />
                  Закреплённые
                </p>
                <div className="space-y-2">
                  {pinnedNotes.map(renderNote)}
                </div>
              </div>
            )}
            {unpinnedNotes.length > 0 && pinnedNotes.length > 0 && (
              <p className="text-[10px] uppercase tracking-wider text-gray-600 font-semibold px-1 mb-2 flex items-center gap-1">
                <Zap size={10} />
                Остальные
              </p>
            )}
            <div className="space-y-2">
              {unpinnedNotes.map(renderNote)}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
