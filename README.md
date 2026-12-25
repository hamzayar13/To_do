# To Do

A small task list. Add a task with a subject and a description, open it to read the details, and delete it when it is done. Tasks are saved in your browser, so they are still there after a reload.

## Run it

```bash
git clone https://github.com/hamzayar13/To_do.git
cd To_do
npm install
npm run dev
```

Vite prints the local address, usually http://localhost:5173. `npm run build` makes a production build and `npm run lint` checks the code.

## How it works

- State lives in one reducer (`src/store/task_reducer.jsx`), shared through React context.
- Every change to the list is written to `localStorage`. If storage is blocked or holds bad data, the app starts with an empty list instead of failing.
- React Router handles the Home, Add, About and task pages. The interface uses Bootstrap.
