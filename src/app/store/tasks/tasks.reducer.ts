import { createFeature, createReducer, on } from '@ngrx/store';
import { Task, TaskFilter } from '../../models/task.model';
import { TasksActions } from './tasks.actions';

export interface TasksState {
  tasks: Task[];
  filter: TaskFilter;
  loading: boolean;
  error: string | null;
  lastAction: string;
}

export const initialState: TasksState = {
  tasks: [],
  filter: 'all',
  loading: false,
  error: null,
  lastAction: 'Store initialized',
};

/**
 * Pure reducer: takes (currentState, action) and returns a new immutable state.
 * Never performs side effects (no Dexie/API calls here).
 */
export const tasksFeature = createFeature({
  name: 'tasks',
  reducer: createReducer(
    initialState,

    on(TasksActions.loadTasks, (state) => ({
      ...state,
      loading: true,
      error: null,
      lastAction: 'Dispatched: Load Tasks → Effect reading IndexedDB...',
    })),
    on(TasksActions.loadTasksSuccess, (state, { tasks }) => ({
      ...state,
      tasks,
      loading: false,
      lastAction: `Loaded ${tasks.length} task(s) from Dexie (IndexedDB)`,
    })),
    on(TasksActions.loadTasksFailure, (state, { error }) => ({
      ...state,
      loading: false,
      error,
      lastAction: `Load Tasks failed: ${error}`,
    })),

    on(TasksActions.addTask, (state, { title }) => ({
      ...state,
      error: null,
      lastAction: `Dispatched: Add Task ("${title}") → Effect writing to Dexie...`,
    })),
    on(TasksActions.addTaskSuccess, (state, { task }) => ({
      ...state,
      tasks: [task, ...state.tasks],
      lastAction: `Saved task #${task.id} in Dexie & updated NgRx Store`,
    })),
    on(TasksActions.addTaskFailure, (state, { error }) => ({
      ...state,
      error,
      lastAction: `Add Task failed: ${error}`,
    })),

    on(TasksActions.toggleTask, (state, { id, completed }) => ({
      ...state,
      error: null,
      lastAction: `Dispatched: Toggle Task #${id} (${completed ? 'done' : 'active'}) → Effect updating Dexie...`,
    })),
    on(TasksActions.toggleTaskSuccess, (state, { task }) => ({
      ...state,
      tasks: state.tasks.map((t) => (t.id === task.id ? task : t)),
      lastAction: `Updated task #${task.id} in Dexie & NgRx Store`,
    })),
    on(TasksActions.toggleTaskFailure, (state, { error }) => ({
      ...state,
      error,
      lastAction: `Toggle Task failed: ${error}`,
    })),

    on(TasksActions.deleteTask, (state, { id }) => ({
      ...state,
      error: null,
      lastAction: `Dispatched: Delete Task #${id} → Effect deleting from Dexie...`,
    })),
    on(TasksActions.deleteTaskSuccess, (state, { id }) => ({
      ...state,
      tasks: state.tasks.filter((t) => t.id !== id),
      lastAction: `Deleted task #${id} from Dexie & NgRx Store`,
    })),
    on(TasksActions.deleteTaskFailure, (state, { error }) => ({
      ...state,
      error,
      lastAction: `Delete Task failed: ${error}`,
    })),

    on(TasksActions.clearCompleted, (state) => ({
      ...state,
      error: null,
      lastAction: 'Dispatched: Clear Completed → Effect bulk-deleting in Dexie...',
    })),
    on(TasksActions.clearCompletedSuccess, (state, { deletedIds }) => ({
      ...state,
      tasks: state.tasks.filter((t) => t.id === undefined || !deletedIds.includes(t.id)),
      lastAction: `Cleared ${deletedIds.length} completed task(s) from Dexie & Store`,
    })),
    on(TasksActions.clearCompletedFailure, (state, { error }) => ({
      ...state,
      error,
      lastAction: `Clear Completed failed: ${error}`,
    })),

    on(TasksActions.setFilter, (state, { filter }) => ({
      ...state,
      filter,
      lastAction: `Filter changed to "${filter}" (pure NgRx Store update, no DB call)`,
    }))
  ),
});
