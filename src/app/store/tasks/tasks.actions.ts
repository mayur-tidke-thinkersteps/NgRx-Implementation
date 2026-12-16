import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { Task, TaskFilter, TaskPriority } from '../../models/task.model';

/**
 * NgRx Actions describe events that happen in the app.
 * Async operations follow the pattern: Trigger -> Success / Failure.
 */
export const TasksActions = createActionGroup({
  source: 'Tasks',
  events: {
    // Load all tasks from IndexedDB on startup
    'Load Tasks': emptyProps(),
    'Load Tasks Success': props<{ tasks: Task[] }>(),
    'Load Tasks Failure': props<{ error: string }>(),

    // Add a new task
    'Add Task': props<{ title: string; priority: TaskPriority }>(),
    'Add Task Success': props<{ task: Task }>(),
    'Add Task Failure': props<{ error: string }>(),

    // Toggle completed state
    'Toggle Task': props<{ id: number; completed: boolean }>(),
    'Toggle Task Success': props<{ task: Task }>(),
    'Toggle Task Failure': props<{ error: string }>(),

    // Delete a single task
    'Delete Task': props<{ id: number }>(),
    'Delete Task Success': props<{ id: number }>(),
    'Delete Task Failure': props<{ error: string }>(),

    // Clear all completed tasks
    'Clear Completed': emptyProps(),
    'Clear Completed Success': props<{ deletedIds: number[] }>(),
    'Clear Completed Failure': props<{ error: string }>(),

    // Pure UI state action (handled directly by reducer, no Effect needed)
    'Set Filter': props<{ filter: TaskFilter }>(),
  },
});
