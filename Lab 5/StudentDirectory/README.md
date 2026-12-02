# Student Directory: Global State

The Student Directory with app-wide state, so any screen can add, remove or reset students.

<p>
<img src="../../docs/screenshots/lab-5-global-state/01-student-list.png" width="220" alt="Student list with Reset"> <img src="../../docs/screenshots/lab-5-global-state/02-detail-with-remove.png" width="220" alt="Detail with Remove"> <img src="../../docs/screenshots/lab-5-global-state/03-add-student-screen.png" width="220" alt="Add student screen">
</p>

## Features

- Shared state with `useReducer` and React Context, exposed through a `useStudents` hook
- Typed actions: add, remove and reset
- Add Student on its own route, with no prop drilling
- Remove with a confirmation dialog, and a Reset button that restores the original list
- Live student count and a duplicate-ID check

## Built With

React Native · Expo SDK 54 · Expo Router · TypeScript

## Run

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go, or press `w` to open it in the browser.
