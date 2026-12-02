import { Note, ParaCategory } from '../types';
import {
  Brain,
  FolderKanban,
  Compass,
  BookOpen,
  Archive,
  Star,
  TrendingUp,
  Clock,
  FileText,
  Sparkles,
  Zap,
  Target,
  Lightbulb,
} from 'lucide-react';

interface DashboardProps {
  notes: Note[];
  onSelectNote: (id: string) => void;
  onSelectCategory: (cat: ParaCategory | 'all' | 'favorites') => void;
  onNewNote: (category: ParaCategory) => void;
}

export default function Dashboard({ notes, onSelectNote, onSelectCategory, onNewNote }: DashboardProps) {
  const recentNotes = [...notes].sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()).slice(0, 5);
  const favoriteNotes = notes.filter((n) => n.isFavorite);
  const totalLinks = notes.reduce((acc, n) => acc + n.linkedNotes.length, 0);
  const totalTags = new Set(notes.flatMap((n) => n.tags)).size;

  const stats = [
    { label: 'Всего заметок', value: notes.length, icon: <FileText size={18} />, color: 'from-indigo-500 to-blue-500' },
    { label: 'Связей', value: totalLinks, icon: <Zap size={18} />, color: 'from-purple-500 to-pink-500' },
    { label: 'Тегов', value: totalTags, icon: <Sparkles size={18} />, color: 'from-amber-500 to-orange-500' },
    { label: 'Избранных', value: favoriteNotes.length, icon: <Star size={18} />, color: 'from-yellow-500 to-amber-500' },
  ];

  const paraCards = [
    { key: 'projects' as ParaCategory, label: 'Проекты', icon: <FolderKanban size={20} />, color: 'from-indigo-500/20 to-blue-500/20 border-indigo-500/30', iconColor: 'text-indigo-400', desc: 'Краткосрочные задачи с дедлайном' },
    { key: 'areas' as ParaCategory, label: 'Области', icon: <Compass size={20} />, color: 'from-emerald-500/20 to-teal-500/20 border-emerald-500/30', iconColor: 'text-emerald-400', desc: 'Долгосрочные зоны ответственности' },
    { key: 'resources' as ParaCategory, label: 'Ресурсы', icon: <BookOpen size={20} />, color: 'from-amber-500/20 to-orange-500/20 border-amber-500/30', iconColor: 'text-amber-400', desc: 'Темы интереса и материалы' },
    { key: 'archives' as ParaCategory, label: 'Архив', icon: <Archive size={20} />, color: 'from-gray-500/20 to-gray-600/20 border-gray-500/30', iconColor: 'text-gray-400', desc: 'Завершённые и неактивные' },
  ];

  return (
    <div className="flex-1 overflow-y-auto bg-gray-950/50">
      <div className="max-w-4xl mx-auto px-8 py-10">
        {/* Welcome */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <Brain size={22} className="text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Добро пожаловать в Second Brain</h1>
              <p className="text-sm text-gray-500">Ваша личная база знаний по методологии Тьяго Форте</p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          {stats.map((stat) => (
            <div key={stat.label} className="p-4 rounded-xl bg-gray-800/30 border border-gray-800 hover:border-gray-700 transition-colors">
              <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center text-white mb-3`}>
                {stat.icon}
              </div>
              <p className="text-2xl font-bold text-white">{stat.value}</p>
              <p className="text-xs text-gray-500 mt-0.5">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* PARA Cards */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-white flex items-center gap-2">
              <Target size={16} className="text-indigo-400" />
              Система PARA
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {paraCards.map((card) => {
              const count = notes.filter((n) => n.category === card.key).length;
              return (
                <button
                  key={card.key}
                  onClick={() => onSelectCategory(card.key)}
                  className={`p-4 rounded-xl bg-gradient-to-br ${card.color} border text-left hover:scale-[1.02] transition-all group`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className={card.iconColor}>{card.icon}</span>
                    <span className="text-xs text-gray-500 bg-gray-900/50 px-2 py-0.5 rounded-full">{count} заметок</span>
                  </div>
                  <h3 className="text-sm font-semibold text-white mb-0.5">{card.label}</h3>
                  <p className="text-xs text-gray-500">{card.desc}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
            <Lightbulb size={16} className="text-amber-400" />
            Быстрые действия
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            <button
              onClick={() => onNewNote('projects')}
              className="p-3 rounded-xl bg-gray-800/30 border border-gray-800 hover:border-indigo-500/30 hover:bg-indigo-500/5 transition-all text-left group"
            >
              <FolderKanban size={16} className="text-indigo-400 mb-2" />
              <p className="text-xs text-gray-300 group-hover:text-white transition-colors">Новый проект</p>
            </button>
            <button
              onClick={() => onNewNote('resources')}
              className="p-3 rounded-xl bg-gray-800/30 border border-gray-800 hover:border-amber-500/30 hover:bg-amber-500/5 transition-all text-left group"
            >
              <BookOpen size={16} className="text-amber-400 mb-2" />
              <p className="text-xs text-gray-300 group-hover:text-white transition-colors">Новый ресурс</p>
            </button>
            <button
              onClick={() => onNewNote('areas')}
              className="p-3 rounded-xl bg-gray-800/30 border border-gray-800 hover:border-emerald-500/30 hover:bg-emerald-500/5 transition-all text-left group"
            >
              <Compass size={16} className="text-emerald-400 mb-2" />
              <p className="text-xs text-gray-300 group-hover:text-white transition-colors">Новая область</p>
            </button>
            <button
              onClick={() => onNewNote('resources')}
              className="p-3 rounded-xl bg-gray-800/30 border border-gray-800 hover:border-purple-500/30 hover:bg-purple-500/5 transition-all text-left group"
            >
              <Sparkles size={16} className="text-purple-400 mb-2" />
              <p className="text-xs text-gray-300 group-hover:text-white transition-colors">Быстрая идея</p>
            </button>
          </div>
        </div>

        {/* Recent Notes */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-white flex items-center gap-2">
              <Clock size={16} className="text-gray-400" />
              Недавние заметки
            </h2>
          </div>
          <div className="space-y-2">
            {recentNotes.map((note) => (
              <button
                key={note.id}
                onClick={() => onSelectNote(note.id)}
                className="w-full flex items-center gap-3 p-3 rounded-xl bg-gray-800/20 border border-gray-800 hover:bg-gray-800/40 hover:border-gray-700 transition-all text-left group"
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                  note.category === 'projects' ? 'bg-indigo-500/20' :
                  note.category === 'areas' ? 'bg-emerald-500/20' :
                  note.category === 'resources' ? 'bg-amber-500/20' : 'bg-gray-500/20'
                }`}>
                  <FileText size={14} className={
                    note.category === 'projects' ? 'text-indigo-400' :
                    note.category === 'areas' ? 'text-emerald-400' :
                    note.category === 'resources' ? 'text-amber-400' : 'text-gray-400'
                  } />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-200 truncate group-hover:text-white transition-colors">{note.title}</p>
                  <p className="text-xs text-gray-600 truncate mt-0.5">{note.content.replace(/[#*`>\-\[\]]/g, '').substring(0, 60)}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {note.isFavorite && <Star size={12} className="text-yellow-400" />}
                  {note.tags.slice(0, 1).map((tag) => (
                    <span key={tag} className="text-[10px] text-gray-600">#{tag}</span>
                  ))}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* CODE Method */}
        <div className="p-5 rounded-xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp size={16} className="text-indigo-400" />
            <h3 className="text-sm font-semibold text-white">Метод CODE</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { letter: 'C', label: 'Capture', desc: 'Собирайте', color: 'text-indigo-400' },
              { letter: 'O', label: 'Organize', desc: 'Организуйте', color: 'text-emerald-400' },
              { letter: 'D', label: 'Distill', desc: 'Выделяйте суть', color: 'text-amber-400' },
              { letter: 'E', label: 'Express', desc: 'Делитесь', color: 'text-purple-400' },
            ].map((item) => (
              <div key={item.letter} className="text-center">
                <div className={`text-2xl font-bold ${item.color} mb-1`}>{item.letter}</div>
                <p className="text-xs text-gray-300 font-medium">{item.label}</p>
                <p className="text-[10px] text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
