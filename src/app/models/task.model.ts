export type TaskPriority = 'low' | 'medium' | 'high';

export type TaskFilter = 'all' | 'active' | 'completed';

export interface Task {
  /** Auto-incremented primary key managed by IndexedDB / Dexie */
  id?: number;
  title: string;
  completed: boolean;
  priority: TaskPriority;
  createdAt: number;
}
