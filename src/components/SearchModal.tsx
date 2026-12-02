import { useState, useEffect, useRef } from 'react';
import { Note } from '../types';
import { Search, X, FileText, Clock, ArrowRight, Brain } from 'lucide-react';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  notes: Note[];
  onSelectNote: (id: string) => void;
}

export default function SearchModal({ isOpen, onClose, notes, onSelectNote }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyNav = (e: KeyboardEvent) => {
      if (e.key === 'Enter') {
        const firstBtn = document.querySelector('[data-search-result]') as HTMLButtonElement;
        if (firstBtn) firstBtn.click();
      }
    };
    window.addEventListener('keydown', handleKeyNav);
    return () => window.removeEventListener('keydown', handleKeyNav);
  }, [isOpen]);

  if (!isOpen) return null;

  const filtered = query.trim()
    ? notes.filter(
        (n) =>
          n.title.toLowerCase().includes(query.toLowerCase()) ||
          n.content.toLowerCase().includes(query.toLowerCase()) ||
          n.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()))
      )
    : notes.slice(0, 8);

  const highlightText = (text: string, highlight: string) => {
    if (!highlight) return text;
    const idx = text.toLowerCase().indexOf(highlight.toLowerCase());
    if (idx === -1) return text;
    return (
      <>
        {text.substring(0, idx)}
        <span className="text-indigo-400 font-medium">{text.substring(idx, idx + highlight.length)}</span>
        {text.substring(idx + highlight.length)}
      </>
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh]">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-lg bg-gray-900 border border-gray-700 rounded-2xl shadow-2xl overflow-hidden">
        {/* Search input */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-800">
          <Search size={18} className="text-gray-500" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Поиск по заметкам, тегам, содержимому..."
            className="flex-1 bg-transparent text-sm text-white outline-none placeholder-gray-600"
          />
          {query && (
            <button onClick={() => setQuery('')} className="text-gray-500 hover:text-gray-300">
              <X size={14} />
            </button>
          )}
          <kbd className="text-[10px] text-gray-500 bg-gray-800 px-1.5 py-0.5 rounded">ESC</kbd>
        </div>

        {/* Results */}
        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center py-8 text-center">
              <Brain size={24} className="text-gray-700 mb-2" />
              <p className="text-sm text-gray-500">Ничего не найдено</p>
              <p className="text-xs text-gray-600 mt-1">Попробуйте другой запрос</p>
            </div>
          ) : (
            <div className="space-y-0.5">
              {filtered.map((note) => (
                <button
                  key={note.id}
                  data-search-result
                  onClick={() => { onSelectNote(note.id); onClose(); }}
                  className="w-full flex items-start gap-3 px-3 py-2.5 rounded-lg text-left hover:bg-gray-800/70 transition-colors group"
                >
                  <FileText size={14} className="text-gray-600 mt-0.5 shrink-0 group-hover:text-indigo-400 transition-colors" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-200 truncate group-hover:text-white transition-colors">
                      {highlightText(note.title, query)}
                    </p>
                    <p className="text-xs text-gray-600 truncate mt-0.5">
                      {highlightText(note.content.replace(/[#*`>\-\[\]]/g, '').substring(0, 80), query)}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[10px] text-gray-600 flex items-center gap-1">
                        <Clock size={9} />
                        {format(new Date(note.updatedAt), 'd MMM', { locale: ru })}
                      </span>
                      {note.tags.slice(0, 2).map((tag) => (
                        <span key={tag} className="text-[10px] text-indigo-400/60">#{tag}</span>
                      ))}
                    </div>
                  </div>
                  <ArrowRight size={14} className="text-gray-700 mt-1 shrink-0 group-hover:text-indigo-400 transition-colors" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-4 py-2 border-t border-gray-800 flex items-center justify-between">
          <span className="text-[10px] text-gray-600">{filtered.length} результатов</span>
          <div className="flex items-center gap-2 text-[10px] text-gray-600">
            <span className="flex items-center gap-1"><kbd className="bg-gray-800 px-1 rounded">↑↓</kbd> навигация</span>
            <span className="flex items-center gap-1"><kbd className="bg-gray-800 px-1 rounded">↵</kbd> открыть</span>
          </div>
        </div>
      </div>
    </div>
  );
}
