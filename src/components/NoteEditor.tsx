import { useState, useEffect, useRef } from 'react';
import { Note, ParaCategory } from '../types';
import {
  Star,
  Pin,
  Tag,
  Link2,
  Clock,
  Bold,
  Italic,
  List,
  ListOrdered,
  Heading1,
  Heading2,
  Code,
  Quote,
  Minus,
  X,
  Plus,
  ArrowRight,
  Brain,
} from 'lucide-react';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';

interface NoteEditorProps {
  note: Note;
  allNotes: Note[];
  onUpdate: (note: Note) => void;
  onToggleFavorite: (id: string) => void;
  onTogglePin: (id: string) => void;
  onLinkNote: (noteId: string, targetId: string) => void;
  onNavigate: (id: string) => void;
}

export default function NoteEditor({ note, allNotes, onUpdate, onToggleFavorite, onTogglePin, onLinkNote, onNavigate }: NoteEditorProps) {
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);
  const [newTag, setNewTag] = useState('');
  const [showLinkPicker, setShowLinkPicker] = useState(false);
  const [isPreview, setIsPreview] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    setTitle(note.title);
    setContent(note.content);
  }, [note.id]);

  const handleTitleChange = (val: string) => {
    setTitle(val);
    onUpdate({ ...note, title: val, updatedAt: new Date().toISOString() });
  };

  const handleContentChange = (val: string) => {
    setContent(val);
    onUpdate({ ...note, content: val, updatedAt: new Date().toISOString() });
  };

  const handleAddTag = () => {
    if (newTag.trim() && !note.tags.includes(newTag.trim())) {
      onUpdate({ ...note, tags: [...note.tags, newTag.trim()], updatedAt: new Date().toISOString() });
      setNewTag('');
    }
  };

  const handleRemoveTag = (tag: string) => {
    onUpdate({ ...note, tags: note.tags.filter((t) => t !== tag), updatedAt: new Date().toISOString() });
  };

  const insertMarkdown = (prefix: string, suffix: string = '') => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selected = content.substring(start, end);
    const newContent = content.substring(0, start) + prefix + selected + suffix + content.substring(end);
    handleContentChange(newContent);
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + prefix.length, start + prefix.length + selected.length);
    }, 0);
  };

  const categoryColors: Record<ParaCategory, string> = {
    projects: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30',
    areas: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
    resources: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
    archives: 'bg-gray-500/20 text-gray-300 border-gray-500/30',
  };

  const categoryLabels: Record<ParaCategory, string> = {
    projects: 'Проект',
    areas: 'Область',
    resources: 'Ресурс',
    archives: 'Архив',
  };

  const availableNotesToLink = allNotes.filter((n) => n.id !== note.id && !note.linkedNotes.includes(n.id));

  const renderMarkdown = (text: string) => {
    let html = text
      .replace(/^### (.+)$/gm, '<h3 class="text-base font-semibold text-white mt-4 mb-2">$1</h3>')
      .replace(/^## (.+)$/gm, '<h2 class="text-lg font-bold text-white mt-5 mb-2">$1</h2>')
      .replace(/^# (.+)$/gm, '<h1 class="text-xl font-bold text-white mt-6 mb-3">$1</h1>')
      .replace(/\*\*(.+?)\*\*/g, '<strong class="text-white font-semibold">$1</strong>')
      .replace(/\*(.+?)\*/g, '<em class="text-gray-200 italic">$1</em>')
      .replace(/`(.+?)`/g, '<code class="bg-gray-800 text-indigo-300 px-1.5 py-0.5 rounded text-xs font-mono">$1</code>')
      .replace(/^> (.+)$/gm, '<blockquote class="border-l-2 border-indigo-500 pl-3 my-2 text-gray-400 italic">$1</blockquote>')
      .replace(/^- (.+)$/gm, '<li class="ml-4 text-gray-300 flex items-start gap-2"><span class="text-indigo-400 mt-1">•</span>$1</li>')
      .replace(/^(\d+)\. (.+)$/gm, '<li class="ml-4 text-gray-300 flex items-start gap-2"><span class="text-indigo-400 font-mono text-xs mt-0.5">$1.</span>$2</li>')
      .replace(/^---$/gm, '<hr class="border-gray-700 my-4" />')
      .replace(/\n\n/g, '<br/><br/>')
      .replace(/\n/g, '<br/>');
    return html;
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-gray-950/50">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-gray-800 bg-gray-900/30">
        <div className="flex items-center gap-1">
          <button onClick={() => insertMarkdown('**', '**')} className="p-1.5 rounded-lg text-gray-500 hover:text-gray-300 hover:bg-gray-800 transition-colors" title="Bold">
            <Bold size={14} />
          </button>
          <button onClick={() => insertMarkdown('*', '*')} className="p-1.5 rounded-lg text-gray-500 hover:text-gray-300 hover:bg-gray-800 transition-colors" title="Italic">
            <Italic size={14} />
          </button>
          <button onClick={() => insertMarkdown('## ')} className="p-1.5 rounded-lg text-gray-500 hover:text-gray-300 hover:bg-gray-800 transition-colors" title="Heading">
            <Heading1 size={14} />
          </button>
          <button onClick={() => insertMarkdown('### ')} className="p-1.5 rounded-lg text-gray-500 hover:text-gray-300 hover:bg-gray-800 transition-colors" title="Subheading">
            <Heading2 size={14} />
          </button>
          <div className="w-px h-4 bg-gray-700 mx-1" />
          <button onClick={() => insertMarkdown('- ')} className="p-1.5 rounded-lg text-gray-500 hover:text-gray-300 hover:bg-gray-800 transition-colors" title="List">
            <List size={14} />
          </button>
          <button onClick={() => insertMarkdown('1. ')} className="p-1.5 rounded-lg text-gray-500 hover:text-gray-300 hover:bg-gray-800 transition-colors" title="Numbered List">
            <ListOrdered size={14} />
          </button>
          <div className="w-px h-4 bg-gray-700 mx-1" />
          <button onClick={() => insertMarkdown('`', '`')} className="p-1.5 rounded-lg text-gray-500 hover:text-gray-300 hover:bg-gray-800 transition-colors" title="Code">
            <Code size={14} />
          </button>
          <button onClick={() => insertMarkdown('> ')} className="p-1.5 rounded-lg text-gray-500 hover:text-gray-300 hover:bg-gray-800 transition-colors" title="Quote">
            <Quote size={14} />
          </button>
          <button onClick={() => insertMarkdown('---\n')} className="p-1.5 rounded-lg text-gray-500 hover:text-gray-300 hover:bg-gray-800 transition-colors" title="Divider">
            <Minus size={14} />
          </button>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPreview(!isPreview)}
            className={`px-2.5 py-1 rounded-lg text-xs transition-colors ${isPreview ? 'bg-indigo-500/20 text-indigo-300' : 'text-gray-500 hover:text-gray-300 hover:bg-gray-800'}`}
          >
            {isPreview ? 'Редактор' : 'Просмотр'}
          </button>
          <button
            onClick={() => onTogglePin(note.id)}
            className={`p-1.5 rounded-lg transition-colors ${note.isPinned ? 'text-yellow-400 bg-yellow-400/10' : 'text-gray-500 hover:text-gray-300 hover:bg-gray-800'}`}
          >
            <Pin size={14} />
          </button>
          <button
            onClick={() => onToggleFavorite(note.id)}
            className={`p-1.5 rounded-lg transition-colors ${note.isFavorite ? 'text-yellow-400 bg-yellow-400/10' : 'text-gray-500 hover:text-gray-300 hover:bg-gray-800'}`}
          >
            <Star size={14} />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto px-8 py-8">
          {/* Category badge */}
          <div className="flex items-center gap-2 mb-4">
            <span className={`px-2 py-0.5 rounded-md text-[10px] font-medium border ${categoryColors[note.category]}`}>
              {categoryLabels[note.category]}
            </span>
            <span className="text-[10px] text-gray-600 flex items-center gap-1">
              <Clock size={10} />
              {format(new Date(note.updatedAt), 'd MMMM yyyy, HH:mm', { locale: ru })}
            </span>
          </div>

          {/* Title */}
          <input
            type="text"
            value={title}
            onChange={(e) => handleTitleChange(e.target.value)}
            placeholder="Название заметки..."
            className="w-full text-2xl font-bold text-white bg-transparent border-none outline-none placeholder-gray-700 mb-6"
          />

          {/* Content */}
          {isPreview ? (
            <div
              className="prose prose-invert max-w-none text-gray-300 leading-relaxed min-h-[300px]"
              dangerouslySetInnerHTML={{ __html: renderMarkdown(content) }}
            />
          ) : (
            <textarea
              ref={textareaRef}
              value={content}
              onChange={(e) => handleContentChange(e.target.value)}
              placeholder="Начните писать... Поддерживается Markdown"
              className="w-full min-h-[400px] bg-transparent text-gray-300 border-none outline-none resize-none leading-relaxed text-sm font-mono placeholder-gray-700"
            />
          )}

          {/* Tags */}
          <div className="mt-8 pt-6 border-t border-gray-800">
            <div className="flex items-center gap-2 mb-3">
              <Tag size={14} className="text-gray-500" />
              <span className="text-xs font-medium text-gray-500">Теги</span>
            </div>
            <div className="flex flex-wrap gap-1.5 mb-3">
              {note.tags.map((tag) => (
                <span
                  key={tag}
                  className="flex items-center gap-1 px-2 py-1 rounded-md bg-gray-800 text-gray-400 text-xs group hover:bg-gray-700 transition-colors"
                >
                  #{tag}
                  <button
                    onClick={() => handleRemoveTag(tag)}
                    className="opacity-0 group-hover:opacity-100 text-gray-500 hover:text-red-400 transition-opacity"
                  >
                    <X size={10} />
                  </button>
                </span>
              ))}
              <div className="flex items-center">
                <input
                  type="text"
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddTag()}
                  placeholder="+ тег"
                  className="w-16 bg-transparent text-xs text-gray-400 outline-none placeholder-gray-700"
                />
              </div>
            </div>
          </div>

          {/* Linked Notes */}
          <div className="mt-6 pt-6 border-t border-gray-800">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Link2 size={14} className="text-gray-500" />
                <span className="text-xs font-medium text-gray-500">Связанные заметки</span>
              </div>
              <button
                onClick={() => setShowLinkPicker(!showLinkPicker)}
                className="flex items-center gap-1 px-2 py-1 rounded-md text-xs text-gray-500 hover:text-gray-300 hover:bg-gray-800 transition-colors"
              >
                <Plus size={12} />
                Связать
              </button>
            </div>

            {showLinkPicker && availableNotesToLink.length > 0 && (
              <div className="mb-3 p-2 rounded-lg bg-gray-800/50 border border-gray-700 max-h-40 overflow-y-auto">
                {availableNotesToLink.map((n) => (
                  <button
                    key={n.id}
                    onClick={() => { onLinkNote(note.id, n.id); setShowLinkPicker(false); }}
                    className="w-full flex items-center gap-2 px-2 py-1.5 rounded text-xs text-gray-400 hover:text-white hover:bg-gray-700 transition-colors text-left"
                  >
                    <Brain size={12} className="text-indigo-400 shrink-0" />
                    <span className="truncate">{n.title}</span>
                    <ArrowRight size={10} className="ml-auto shrink-0 text-gray-600" />
                  </button>
                ))}
              </div>
            )}

            {note.linkedNotes.length > 0 ? (
              <div className="space-y-1">
                {note.linkedNotes.map((linkedId) => {
                  const linked = allNotes.find((n) => n.id === linkedId);
                  if (!linked) return null;
                  return (
                    <button
                      key={linkedId}
                      onClick={() => onNavigate(linkedId)}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-800/30 border border-gray-800 text-xs text-gray-400 hover:text-white hover:border-gray-700 transition-all text-left group"
                    >
                      <Brain size={12} className="text-indigo-400 shrink-0" />
                      <span className="truncate">{linked.title}</span>
                      <ArrowRight size={12} className="ml-auto shrink-0 text-gray-600 group-hover:text-indigo-400 transition-colors" />
                    </button>
                  );
                })}
              </div>
            ) : (
              <p className="text-xs text-gray-600 italic">Нет связанных заметок</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
