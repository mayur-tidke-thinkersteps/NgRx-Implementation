# NgrxDexieTasks
# NgRx + Dexie.js (IndexedDB) Task Manager

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.3.1.
A minimal Angular learning project demonstrating how **NgRx** (in-memory state management) and **Dexie.js** (IndexedDB persistence) work together.

## Development server
## How It Works

To start a local development server, run:
1. **Component (`src/app/app.ts`)**: Dispatches NgRx actions (`loadTasks`, `addTask`, `toggleTask`, `deleteTask`, `clearCompleted`, `setFilter`) and reads reactive state via selectors (`tasks$`, `counts$`, `filter$`, `lastAction$`).
2. **Effects (`src/app/store/tasks/tasks.effects.ts`)**: Listen for actions, call `TaskDbService`, and dispatch `...Success` or `...Failure` actions.
3. **Dexie (`src/app/db/app.db.ts`, `src/app/services/task-db.service.ts`)**: Wraps browser IndexedDB (`NgRxDexieTasksDB`) with typed async CRUD operations.
4. **Reducer (`src/app/store/tasks/tasks.reducer.ts`)**: Purely updates the in-memory store when actions arrive.
5. **Selectors (`src/app/store/tasks/tasks.selectors.ts`)**: Memoized derived views (`selectFilteredTasks`, `selectTaskCounts`).

```bash
ng serve
```
## Run Locally

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
npm start
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
Open `http://localhost:4200` and inspect **DevTools → Application → IndexedDB → NgRxDexieTasksDB** (and **Redux DevTools** if installed).
