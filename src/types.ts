export type Priority = 'low' | 'medium' | 'high';

export interface Poem {
  id: string;
  title: string;
  author: string;
  content: string; // HTML from React-Quill or structured
  type: 'traditional' | 'free';
  tags: string[];
  createdAt: number;
  updatedAt: number;
  version: number;
}

export interface Task {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  time?: string;
  priority: Priority;
  completed: boolean;
  notes?: string;
  relatedPoemId?: string;
  tags: string[];
  createdAt: number;
  updatedAt: number;
  version: number;
}

export interface SleepRecord {
  id: string;
  date: string;
  hours: number;
  quality: 1 | 2 | 3 | 4 | 5;
  notes?: string;
  tags: string[];
  createdAt: number;
  updatedAt: number;
  version: number;
}

export interface FileEntry {
  id: string;
  name: string;
  type: 'file' | 'folder';
  parentId: string | null;
  size?: number;
  mimeType?: string;
  url?: string;
  tags: string[];
  createdAt: number;
  updatedAt: number;
  version: number;
}

export interface UserSettings {
  theme: 'slate' | 'purple' | 'emerald' | 'warm';
  font: 'Amiri' | 'Cairo' | 'Tajawal';
}
