import { createSelector } from '@ngrx/store';
import { tasksFeature } from './tasks.reducer';

// Auto-generated feature selectors from createFeature()
export const {
  selectTasks,
  selectFilter,
  selectLoading,
  selectError,
  selectLastAction,
} = tasksFeature;

/**
 * Memoized derived selector: filters tasks based on the active UI filter.
 */
export const selectFilteredTasks = createSelector(
  selectTasks,
  selectFilter,
  (tasks, filter) => {
    switch (filter) {
      case 'active':
        return tasks.filter((t) => !t.completed);
      case 'completed':
        return tasks.filter((t) => t.completed);
      default:
        return tasks;
    }
  }
);

/**
 * Memoized derived selector: computes summary counts for the UI.
 */
export const selectTaskCounts = createSelector(selectTasks, (tasks) => {
  const completed = tasks.filter((t) => t.completed).length;
  return {
    total: tasks.length,
    active: tasks.length - completed,
    completed,
  };
});
