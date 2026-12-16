import { inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, from, map, mergeMap, of, switchMap } from 'rxjs';
import { TaskDbService } from '../../services/task-db.service';
import { TasksActions } from './tasks.actions';

function toErrorMessage(err: unknown): string {
  return err instanceof Error ? err.message : String(err);
}

/**
 * NgRx Effects bridge the in-memory Store and Dexie (IndexedDB).
 * Each effect listens for a trigger action, calls TaskDbService (converting
 * its Promise into an Observable with `from`), and dispatches Success/Failure.
 */
export const loadTasksEffect = createEffect(
  (actions$ = inject(Actions), taskDb = inject(TaskDbService)) =>
    actions$.pipe(
      ofType(TasksActions.loadTasks),
      switchMap(() =>
        from(taskDb.getAllTasks()).pipe(
          map((tasks) => TasksActions.loadTasksSuccess({ tasks })),
          catchError((err) =>
            of(TasksActions.loadTasksFailure({ error: toErrorMessage(err) }))
          )
        )
      )
    ),
  { functional: true }
);

export const addTaskEffect = createEffect(
  (actions$ = inject(Actions), taskDb = inject(TaskDbService)) =>
    actions$.pipe(
      ofType(TasksActions.addTask),
      mergeMap(({ title, priority }) =>
        from(taskDb.addTask(title, priority)).pipe(
          map((task) => TasksActions.addTaskSuccess({ task })),
          catchError((err) =>
            of(TasksActions.addTaskFailure({ error: toErrorMessage(err) }))
          )
        )
      )
    ),
  { functional: true }
);

export const toggleTaskEffect = createEffect(
  (actions$ = inject(Actions), taskDb = inject(TaskDbService)) =>
    actions$.pipe(
      ofType(TasksActions.toggleTask),
      mergeMap(({ id, completed }) =>
        from(taskDb.toggleTask(id, completed)).pipe(
          map((task) => TasksActions.toggleTaskSuccess({ task })),
          catchError((err) =>
            of(TasksActions.toggleTaskFailure({ error: toErrorMessage(err) }))
          )
        )
      )
    ),
  { functional: true }
);

export const deleteTaskEffect = createEffect(
  (actions$ = inject(Actions), taskDb = inject(TaskDbService)) =>
    actions$.pipe(
      ofType(TasksActions.deleteTask),
      mergeMap(({ id }) =>
        from(taskDb.deleteTask(id)).pipe(
          map(() => TasksActions.deleteTaskSuccess({ id })),
          catchError((err) =>
            of(TasksActions.deleteTaskFailure({ error: toErrorMessage(err) }))
          )
        )
      )
    ),
  { functional: true }
);

export const clearCompletedEffect = createEffect(
  (actions$ = inject(Actions), taskDb = inject(TaskDbService)) =>
    actions$.pipe(
      ofType(TasksActions.clearCompleted),
      switchMap(() =>
        from(taskDb.clearCompleted()).pipe(
          map((deletedIds) => TasksActions.clearCompletedSuccess({ deletedIds })),
          catchError((err) =>
            of(TasksActions.clearCompletedFailure({ error: toErrorMessage(err) }))
          )
        )
      )
    ),
  { functional: true }
);
