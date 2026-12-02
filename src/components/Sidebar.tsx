import { useState } from 'react';
import { Note, ParaCategory } from '../types';
import {
  Brain,
  FolderKanban,
  Compass,
  BookOpen,
  Archive,
  Star,
  LayoutGrid,
  Search,
  Plus,
  ChevronDown,
  ChevronRight,
  Settings,
  Sparkles,
} from 'lucide-react';

interface SidebarProps {
  selectedCategory: ParaCategory | 'all' | 'favorites';
  onSelectCategory: (cat: ParaCategory | 'all' | 'favorites') => void;
  notes: Note[];
  onNewNote: (category: ParaCategory) => void;
  onSearch: () => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

export default function Sidebar({
  selectedCategory,
  onSelectCategory,
  notes,
  onNewNote,
  onSearch,
  collapsed,
  onToggleCollapse,
}: SidebarProps) {
  const [paraExpanded, setParaExpanded] = useState(true);

  const categories: { key: ParaCategory | 'all' | 'favorites'; label: string; icon: React.ReactNode; color: string }[] = [
    { key: 'all', label: 'Все заметки', icon: <LayoutGrid size={18} />, color: 'text-gray-400' },
    { key: 'favorites', label: 'Избранное', icon: <Star size={18} />, color: 'text-yellow-400' },
  ];

  const paraCategories: { key: ParaCategory; label: string; icon: React.ReactNode; color: string; desc: string }[] = [
    { key: 'projects', label: 'Проекты', icon: <FolderKanban size={18} />, color: 'text-indigo-400', desc: 'Краткосрочные задачи' },
    { key: 'areas', label: 'Области', icon: <Compass size={18} />, color: 'text-emerald-400', desc: 'Зоны ответственности' },
    { key: 'resources', label: 'Ресурсы', icon: <BookOpen size={18} />, color: 'text-amber-400', desc: 'Темы интереса' },
    { key: 'archives', label: 'Архив', icon: <Archive size={18} />, color: 'text-gray-400', desc: 'Завершённое' },
  ];

  const getCount = (cat: ParaCategory | 'all' | 'favorites') => {
    if (cat === 'all') return notes.length;
    if (cat === 'favorites') return notes.filter((n) => n.isFavorite).length;
    return notes.filter((n) => n.category === cat).length;
  };

  if (collapsed) {
    return (
      <div className="w-16 bg-gray-900/50 border-r border-gray-800 flex flex-col items-center py-4 gap-3">
        <button onClick={onToggleCollapse} className="p-2 rounded-lg hover:bg-gray-800 transition-colors">
          <Brain size={24} className="text-indigo-400" />
        </button>
        <div className="w-8 h-px bg-gray-700 my-2" />
        {categories.map((cat) => (
          <button
            key={cat.key}
            onClick={() => onSelectCategory(cat.key)}
            className={`p-2 rounded-lg transition-all ${
              selectedCategory === cat.key ? 'bg-indigo-500/20 text-indigo-400' : 'text-gray-500 hover:text-gray-300 hover:bg-gray-800'
            }`}
            title={cat.label}
          >
            {cat.icon}
          </button>
        ))}
        <div className="w-8 h-px bg-gray-700 my-2" />
        {paraCategories.map((cat) => (
          <button
            key={cat.key}
            onClick={() => onSelectCategory(cat.key)}
            className={`p-2 rounded-lg transition-all ${
              selectedCategory === cat.key ? 'bg-indigo-500/20 text-indigo-400' : 'text-gray-500 hover:text-gray-300 hover:bg-gray-800'
            }`}
            title={cat.label}
          >
            {cat.icon}
          </button>
        ))}
        <div className="flex-1" />
        <button onClick={onToggleCollapse} className="p-2 rounded-lg hover:bg-gray-800 text-gray-500 hover:text-gray-300 transition-colors">
          <ChevronRight size={18} />
        </button>
      </div>
    );
  }

  return (
    <div className="w-72 bg-gray-900/50 border-r border-gray-800 flex flex-col h-full">
      {/* Header */}
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
            <Brain size={18} className="text-white" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-white">Second Brain</h1>
            <p className="text-[10px] text-gray-500">Личная база знаний</p>
          </div>
        </div>
        <button onClick={onToggleCollapse} className="p-1.5 rounded-lg hover:bg-gray-800 text-gray-500 hover:text-gray-300 transition-colors">
          <ChevronDown size={16} className="rotate-90" />
        </button>
      </div>

      {/* Search */}
      <div className="px-3 mb-3">
        <button
          onClick={onSearch}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-800/50 border border-gray-700/50 text-gray-400 hover:text-gray-300 hover:border-gray-600 transition-all text-sm"
        >
          <Search size={14} />
          <span>Поиск...</span>
          <span className="ml-auto text-[10px] bg-gray-700 px-1.5 py-0.5 rounded">⌘K</span>
        </button>
      </div>

      {/* Quick Actions */}
      <div className="px-3 mb-3">
        <button
          onClick={() => onNewNote('resources')}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg bg-gradient-to-r from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 text-indigo-300 hover:from-indigo-500/30 hover:to-purple-500/30 transition-all text-sm"
        >
          <Plus size={14} />
          <span>Быстрая заметка</span>
          <Sparkles size={12} className="ml-auto text-indigo-400" />
        </button>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto px-3">
        {/* General */}
        <div className="mb-4">
          <p className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold px-2 mb-1.5">Навигация</p>
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => onSelectCategory(cat.key)}
              className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm transition-all ${
                selectedCategory === cat.key
                  ? 'bg-gray-800 text-white'
                  : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/50'
              }`}
            >
              <span className={cat.color}>{cat.icon}</span>
              <span>{cat.label}</span>
              <span className="ml-auto text-xs text-gray-600">{getCount(cat.key)}</span>
            </button>
          ))}
        </div>

        {/* PARA */}
        <div className="mb-4">
          <button
            onClick={() => setParaExpanded(!paraExpanded)}
            className="w-full flex items-center gap-1 px-2 mb-1.5 text-[10px] uppercase tracking-wider text-gray-500 font-semibold hover:text-gray-400 transition-colors"
          >
            {paraExpanded ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
            <span>PARA Method</span>
          </button>
          {paraExpanded && (
            <div className="space-y-0.5">
              {paraCategories.map((cat) => (
                <button
                  key={cat.key}
                  onClick={() => onSelectCategory(cat.key)}
                  className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm transition-all group ${
                    selectedCategory === cat.key
                      ? 'bg-gray-800 text-white'
                      : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/50'
                  }`}
                >
                  <span className={cat.color}>{cat.icon}</span>
                  <div className="flex-1 text-left">
                    <div>{cat.label}</div>
                    <div className="text-[10px] text-gray-600 group-hover:text-gray-500">{cat.desc}</div>
                  </div>
                  <span className="text-xs text-gray-600">{getCount(cat.key)}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="p-3 border-t border-gray-800">
        <div className="flex items-center gap-2 px-2 py-1.5 text-xs text-gray-500">
          <Settings size={12} />
          <span>{notes.length} заметок в базе</span>
        </div>
      </div>
    </div>
  );
}
