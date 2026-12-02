import { Note, Project, Area, ParaCategory } from './types';
import { v4 as uuidv4 } from 'uuid';

const STORAGE_KEYS = {
  notes: 'secondbrain_notes',
  projects: 'secondbrain_projects',
  areas: 'secondbrain_areas',
};

export function loadNotes(): Note[] {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.notes);
    return data ? JSON.parse(data) : getDefaultNotes();
  } catch {
    return getDefaultNotes();
  }
}

export function saveNotes(notes: Note[]): void {
  localStorage.setItem(STORAGE_KEYS.notes, JSON.stringify(notes));
}

export function loadProjects(): Project[] {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.projects);
    return data ? JSON.parse(data) : getDefaultProjects();
  } catch {
    return getDefaultProjects();
  }
}

export function saveProjects(projects: Project[]): void {
  localStorage.setItem(STORAGE_KEYS.projects, JSON.stringify(projects));
}

export function loadAreas(): Area[] {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.areas);
    return data ? JSON.parse(data) : getDefaultAreas();
  } catch {
    return getDefaultAreas();
  }
}

export function saveAreas(areas: Area[]): void {
  localStorage.setItem(STORAGE_KEYS.areas, JSON.stringify(areas));
}

export function createNote(partial?: Partial<Note>): Note {
  return {
    id: uuidv4(),
    title: 'Новая заметка',
    content: '',
    category: 'resources',
    tags: [],
    linkedNotes: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    isFavorite: false,
    isPinned: false,
    ...partial,
  };
}

export function createProject(partial?: Partial<Project>): Project {
  return {
    id: uuidv4(),
    name: 'Новый проект',
    description: '',
    color: '#6366f1',
    noteIds: [],
    createdAt: new Date().toISOString(),
    ...partial,
  };
}

export function createArea(partial?: Partial<Area>): Area {
  return {
    id: uuidv4(),
    name: 'Новая область',
    description: '',
    icon: '📁',
    noteIds: [],
    createdAt: new Date().toISOString(),
    ...partial,
  };
}

export function searchNotes(notes: Note[], query: string): Note[] {
  if (!query.trim()) return notes;
  const lower = query.toLowerCase();
  return notes.filter(
    (n) =>
      n.title.toLowerCase().includes(lower) ||
      n.content.toLowerCase().includes(lower) ||
      n.tags.some((t) => t.toLowerCase().includes(lower))
  );
}

export function getNotesByCategory(notes: Note[], category: ParaCategory | 'all' | 'favorites'): Note[] {
  if (category === 'all') return notes;
  if (category === 'favorites') return notes.filter((n) => n.isFavorite);
  return notes.filter((n) => n.category === category);
}

export function getAllTags(notes: Note[]): string[] {
  const tags = new Set<string>();
  notes.forEach((n) => n.tags.forEach((t) => tags.add(t)));
  return Array.from(tags).sort();
}

function getDefaultNotes(): Note[] {
  return [
    {
      id: '1',
      title: '🧠 Методология Second Brain',
      content: `## Что такое Second Brain?

**Second Brain** — это методология управления личной базой знаний, разработанная Тьяго Форте.

### Система CODE:
1. **Capture** — Собирайте то, что резонирует
2. **Organize** — Организуйте по полезности (PARA)
3. **Distill** — Выделяйте суть
4. **Express** — Делитесь результатами

### Система PARA:
- **Projects** — Краткосрочные задачи с дедлайном
- **Areas** — Области ответственности (здоровье, финансы, карьера)
- **Resources** — Темы интереса и полезные материалы
- **Archives** — Завершённые проекты и неактивные области

> "Your mind is for having ideas, not holding them." — David Allen`,
      category: 'resources',
      tags: ['методология', 'продуктивность', 'second-brain'],
      linkedNotes: ['2', '3'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isFavorite: true,
      isPinned: true,
    },
    {
      id: '2',
      title: '📋 Система PARA',
      content: `## PARA — основа организации

### Projects (Проекты)
Краткосрочные усилия с чётким дедлайном.
- Написать статью
- Запустить сайт
- Подготовить презентацию

### Areas (Области)
Долгосрочные сферы ответственности.
- Здоровье
- Финансы
- Карьера
- Отношения

### Resources (Ресурсы)
Темы, представляющие интерес.
- Книги
- Курсы
- Инструменты
- Идеи

### Archives (Архив)
Всё завершённое и неактивное.`,
      category: 'resources',
      tags: ['PARA', 'организация', 'методология'],
      linkedNotes: ['1'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isFavorite: true,
      isPinned: false,
    },
    {
      id: '3',
      title: '💡 Принципы захвата информации',
      content: `## Capture — Захват информации

### Что захватывать:
- ✅ Идеи и инсайты
- ✅ Цитаты и выдержки
- ✅ Задачи и TODO
- ✅ Ссылки на полезные материалы
- ✅ Личные размышления

### Как захватывать:
1. **Быстро** — Минимум трения
2. **Без фильтрации** — Сначала всё, потом сортировка
3. **С контекстом** — Почему это важно?

### Инструменты захвата:
- Мобильное приложение для быстрых заметок
- Web clipper для статей
- Голосовые заметки
- Скриншоты`,
      category: 'resources',
      tags: ['capture', 'захват', 'привычки'],
      linkedNotes: ['1'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isFavorite: false,
      isPinned: false,
    },
  ];
}

function getDefaultProjects(): Project[] {
  return [
    {
      id: 'p1',
      name: 'Изучить Second Brain',
      description: 'Прочитать книгу Тьяго Форте и внедрить методологию',
      color: '#6366f1',
      noteIds: ['1', '2', '3'],
      createdAt: new Date().toISOString(),
    },
  ];
}

function getDefaultAreas(): Area[] {
  return [
    {
      id: 'a1',
      name: 'Саморазвитие',
      description: 'Личностный рост и продуктивность',
      icon: '🚀',
      noteIds: ['1', '2'],
      createdAt: new Date().toISOString(),
    },
    {
      id: 'a2',
      name: 'Здоровье',
      description: 'Физическое и ментальное здоровье',
      icon: '💪',
      noteIds: [],
      createdAt: new Date().toISOString(),
    },
    {
      id: 'a3',
      name: 'Карьера',
      description: 'Профессиональное развитие',
      icon: '💼',
      noteIds: [],
      createdAt: new Date().toISOString(),
    },
  ];
}
