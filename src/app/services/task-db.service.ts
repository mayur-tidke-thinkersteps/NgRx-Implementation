import { Injectable } from '@angular/core';
import { db } from '../db/app.db';
import { Task, TaskPriority } from '../models/task.model';

/**
 * Persistence service backed by Dexie (IndexedDB).
 * NgRx Effects call this service—just like they would call an HTTP API—
 * keeping side effects out of reducers and components.
 */
@Injectable({ providedIn: 'root' })
export class TaskDbService {
  async getAllTasks(): Promise<Task[]> {
    return db.tasks.orderBy('createdAt').reverse().toArray();
  }

  async addTask(title: string, priority: TaskPriority): Promise<Task> {
    const newTask: Task = {
      title: title.trim(),
      completed: false,
      priority,
      createdAt: Date.now(),
    };

    const id = await db.tasks.add(newTask);
    return { ...newTask, id };
  }

  async toggleTask(id: number, completed: boolean): Promise<Task> {
    await db.tasks.update(id, { completed });
    const updated = await db.tasks.get(id);
    if (!updated) {
      throw new Error(`Task ${id} not found in IndexedDB`);
    }
    return updated;
  }

  async deleteTask(id: number): Promise<void> {
    await db.tasks.delete(id);
  }

  async clearCompleted(): Promise<number[]> {
    const completedTasks = await db.tasks.filter((t) => t.completed).toArray();
    const ids = completedTasks
      .map((t) => t.id)
      .filter((id): id is number => id !== undefined);

    if (ids.length > 0) {
      await db.tasks.bulkDelete(ids);
    }
    return ids;
  }
}
