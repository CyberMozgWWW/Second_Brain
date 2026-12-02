export type ParaCategory = 'projects' | 'areas' | 'resources' | 'archives';

export interface Note {
  id: string;
  title: string;
  content: string;
  category: ParaCategory;
  tags: string[];
  linkedNotes: string[];
  createdAt: string;
  updatedAt: string;
  isFavorite: boolean;
  isPinned: boolean;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  color: string;
  noteIds: string[];
  createdAt: string;
}

export interface Area {
  id: string;
  name: string;
  description: string;
  icon: string;
  noteIds: string[];
  createdAt: string;
}

export interface AppState {
  notes: Note[];
  projects: Project[];
  areas: Area[];
  searchQuery: string;
  selectedCategory: ParaCategory | 'all' | 'favorites';
  selectedNoteId: string | null;
  sidebarOpen: boolean;
}
