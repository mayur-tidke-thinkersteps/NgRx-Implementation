import Dexie, { type EntityTable } from 'dexie';
import { Task } from '../models/task.model';

/**
 * Dexie database definition.
 * Wraps browser IndexedDB with a typed, Promise-based API.
 */
export class AppDatabase extends Dexie {
  // 'id' is the primary key property on Task
  tasks!: EntityTable<Task, 'id'>;

  constructor() {
    super('NgRxDexieTasksDB');

    // Schema syntax:
    // '++id' = auto-incrementing primary key
    // Other listed fields are indexed for fast queries/sorting
    this.version(1).stores({
      tasks: '++id, completed, priority, createdAt',
    });
  }
}

export const db = new AppDatabase();
