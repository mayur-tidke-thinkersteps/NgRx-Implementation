import { AsyncPipe, DatePipe } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Task, TaskFilter, TaskPriority } from './models/task.model';
import { TasksActions } from './store/tasks/tasks.actions';
import {
  selectError,
  selectFilter,
  selectFilteredTasks,
  selectLastAction,
  selectLoading,
  selectTaskCounts,
} from './store/tasks/tasks.selectors';

@Component({
  selector: 'app-root',
  imports: [AsyncPipe, DatePipe, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  private readonly store = inject(Store);

  // Reactive slices from the NgRx Store via Selectors
  readonly tasks$ = this.store.select(selectFilteredTasks);
  readonly filter$ = this.store.select(selectFilter);
  readonly counts$ = this.store.select(selectTaskCounts);
  readonly loading$ = this.store.select(selectLoading);
  readonly error$ = this.store.select(selectError);
  readonly lastAction$ = this.store.select(selectLastAction);

  // Local form state (doesn't need to live in NgRx Store)
  newTitle = '';
  newPriority: TaskPriority = 'medium';

  readonly filters: { value: TaskFilter; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'active', label: 'Active' },
    { value: 'completed', label: 'Completed' },
  ];

  ngOnInit(): void {
    // Dispatch Load Tasks on startup -> Effect reads from Dexie -> Reducer populates Store
    this.store.dispatch(TasksActions.loadTasks());
  }

  onAddTask(): void {
    const trimmed = this.newTitle.trim();
    if (!trimmed) return;

    this.store.dispatch(
      TasksActions.addTask({
        title: trimmed,
        priority: this.newPriority,
      })
    );

    this.newTitle = '';
    this.newPriority = 'medium';
  }

  onToggleTask(task: Task): void {
    if (task.id === undefined) return;
    this.store.dispatch(
      TasksActions.toggleTask({
        id: task.id,
        completed: !task.completed,
      })
    );
  }

  onDeleteTask(id: number | undefined): void {
    if (id === undefined) return;
    this.store.dispatch(TasksActions.deleteTask({ id }));
  }

  onSetFilter(filter: TaskFilter): void {
    this.store.dispatch(TasksActions.setFilter({ filter }));
  }

  onClearCompleted(): void {
    this.store.dispatch(TasksActions.clearCompleted());
  }
}
