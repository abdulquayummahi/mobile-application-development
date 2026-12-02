# StudentDirectory

A searchable, scrollable list of student profile cards with a tappable detail view an "Add Student" form with live validation, global state with `useReducer` and `useContext`, and a Statistics tab built with advanced hooks, built with **React Native**, **Expo**, and **TypeScript**.

**Week 7 lab (AsyncStorage):** the student list is saved to the device and restored on every start, so added or removed students survive closing the app. Includes the optional location field (Section 6) and all four practice exercises.

<p>
<img src="../../docs/screenshots/lab-7-asyncstorage/01-persistent-list.png" width="220" alt="Persistent list"> <img src="../../docs/screenshots/lab-7-asyncstorage/02-statistics-clear-storage.png" width="220" alt="Statistics with Clear Storage"> <img src="../../docs/screenshots/lab-7-asyncstorage/03-add-student-location.png" width="220" alt="Add student with location">
</p>

This is the Week 6 project for _Mobile Application Development with React Native & Expo_ at the Department of Computer Science, Faculty of Science and Technology, American International University-Bangladesh (AIUB). It extends the Week 5 StudentDirectory and follows the Week 6 lab manual, "Advanced Hooks — Extending StudentDirectory with a Statistics Screen".

## Features

- **Dynamic list:** students render in a `FlatList` with `keyExtractor`, `renderItem`, and an empty-state message.
- **Live search:** a `TextInput` filters the list by name or department as you type.
- **Avatars:** each row shows a remote avatar using `Image` with `resizeMode="cover"`.
- **Tap to select:** tapping a row highlights it and shows a detail card below the list. Tapping the same row again deselects it.
- **Detail view:** the card shows the student's bio and skill badges. It uses conditional rendering with `useState`, so there is no navigation.
- **Typed props:** component props are described with TypeScript interfaces.
- **Add Student form:** five controlled fields held in one combined `useState` object (`name`, `studentId`, `department`, `bio`, `skillsText`).
- **Live validation:** a `useEffect` with the dependency array `[formData]` re-validates the whole form on every keystroke. Student ID must match `NN-NNNNN-N`.
- **Touched fields:** errors only appear after a field is blurred, or after a submit attempt.
- **Fake async submit:** a `setTimeout` simulates a 1.5 second network call, and its `useEffect` cleanup cancels it if the screen unmounts.
- **Global state:** the student list lives in a `StudentsContext` powered by `useReducer`. The Week 4 `onSubmitSuccess` callback is gone.
- **Named actions:** `ADD_STUDENT`, `REMOVE_STUDENT`, and `RESET` are described by a typed action union in `context/students-reducer.ts`.
- **Add Student route:** the form has its own screen, `app/(tabs)/add-student.tsx`, hidden from the tab bar with `href: null`.
- **Remove Student:** the detail card asks for confirmation (`Alert.alert` on iOS and Android, `window.confirm` on web) and dispatches `REMOVE_STUDENT`.
- **Debounced search:** the custom hook `useDebounce(value, delay)` delays filtering until the user pauses typing.
- **`useMemo` and `useCallback`:** the filtered list is memoized on `[students, debouncedQuery]`, and `handleSelect` has a stable reference.
- **`useRef` auto-focus:** the search bar receives focus 300ms after the Home tab mounts. `SearchBar` uses `forwardRef`.
- **Statistics tab:** total students, a department breakdown with percentage bars, and the top 5 skills. Both derived datasets use `useMemo`.

## Tech Stack

- [Expo](https://expo.dev/) (SDK 54) with Expo Router
- [React Native](https://reactnative.dev/)
- TypeScript
- `react-native-safe-area-context`

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS) and npm
- The [Expo Go](https://expo.dev/go) app on a phone, or a web browser

### Installation

```bash
git clone -b async-starter https://github.com/sazid-uddin/MAD-Fall-26-StudentDirectory.git
cd MAD-Fall-26-StudentDirectory
npm install
```

### Run the app

```bash
npx expo start
```

Then either:

- scan the QR code with Expo Go (Android) or the Camera app (iOS), or
- press `w` in the terminal to open the app in your web browser.

> Most features work in the browser. Platform-specific props such as `elevation` and `shadow*` may look slightly different there.

### Creating the project from scratch

```bash
npx create-expo-app@latest StudentDirectory --template default@sdk-54
cd StudentDirectory
```

Then add `"jsx": "react-native"` under `compilerOptions` in `tsconfig.json`.

## Project Structure

```
StudentDirectory/
├── app/
│   ├── _layout.tsx            # root layout: wraps the Stack in StudentsProvider
│   └── (tabs)/
│       ├── index.tsx          # main screen: debounced, memoized search; auto-focus
│       ├── statistics.tsx     # Statistics tab
│       └── add-student.tsx    # route that renders AddStudentForm
├── components/
│   ├── search-bar.tsx         # controlled search input (forwardRef)
│   ├── stat-bar.tsx           # department bar with percentage
│   ├── student-item.tsx       # single row in the list
│   ├── student-detail.tsx     # expanded detail card with Remove button
│   ├── form-field.tsx         # reusable labeled input + error text
│   └── add-student-form.tsx   # the full Add Student form
├── context/
│   ├── students-reducer.ts    # action types + reducer function
│   └── students-context.tsx   # context, provider, useStudents hook
├── hooks/
│   └── use-debounce.ts        # custom debounce hook
├── data/
│   └── students.ts            # Student interface + static STUDENTS array
└── ...
```

## How It Works

### Data model

`data/students.ts` exports a `Student` interface and a static `STUDENTS` array of 10 students.

```ts
export interface Student {
    id: string;
    name: string;
    studentId: string;
    department: string;
    bio: string;
    skills: string[];
    avatarUrl: string;
}
```

Avatars come from [pravatar.cc](https://pravatar.cc/), a free placeholder image service. It needs no sign-up and is served over HTTPS.

### Components

- **`StudentItem`** renders one row: avatar, name, department, and ID. It uses a Flexbox row, with `flex: 1` on the text column so it fills the space between the avatar and the chevron. It is wrapped in a `TouchableOpacity`. Props are `student`, `onPress`, and `isSelected`.
- **`SearchBar`** is a controlled `TextInput`. The parent owns the state and passes `value` and `onChangeText`. The `placeholder` prop is optional and defaults to "Search students...".
- **`StudentDetail`** shows the selected student's name, department, ID badge, bio, and skill badges.
- **`FormField`** pairs a labeled `TextInput` with an optional inline error message. It accepts an `onBlur` callback.
- **`AddStudentForm`** owns the form state, validation, touched tracking, and the fake submit. It takes no props: when the submit finishes it dispatches `ADD_STUDENT` and calls `router.back()`.
- **`StudentsProvider` and `useStudents`** (`context/students-context.tsx`) supply `{ students, dispatch }` to every screen. `useStudents()` throws if it is used outside the provider.
- **`StatBar`** draws one labeled bar with a count and a percentage.
- **`Statistics`** (`app/(tabs)/statistics.tsx`) reads `students` from the context and derives `deptStats` and `topSkills` with two separate `useMemo` calls.
- **`HomeScreen`** (`app/(tabs)/index.tsx`) keeps only `query` and `selectedStudent` as local state. It reads `students` from `useStudents()` and computes `filtered` on every render.

### Key concepts covered

- `FlatList` with `data`, `keyExtractor`, `renderItem`, and `ListEmptyComponent`
- Derived values versus state: `filtered` is computed, not stored
- Controlled inputs and lifting state up
- Conditional rendering: `{selectedStudent && <StudentDetail ... />}`
- Optional chaining (`selectedStudent?.id`) and nullish coalescing (`??`)
- Flexbox layout: `flexDirection`, `alignItems`, `flex`, and `alignSelf`
- Combined versus separate `useState`, and `keyof` typed field updaters
- `useEffect` with a dependency array, and cleanup functions
- Regex validation, touched state, and derived values such as `isFormValid`
- `useReducer` with a discriminated union of actions
- `createContext`, a Provider component, and a custom hook with a guard
- Prop drilling versus global state, and why local-only state stays local
- Custom hooks and generics (`useDebounce<T>`)
- `useMemo` (caches a value) versus `useCallback` (caches a function)
- `useRef` (no re-render) versus `useState` (re-renders), and `forwardRef`

## Week 7: AsyncStorage

- **Install:** `npx expo install @react-native-async-storage/async-storage` (and `expo-location` for Section 6).
- **`LOAD` action:** `studentsReducer` replaces the whole list with the data read from storage in one dispatch.
- **Load on mount:** `StudentsProvider` reads storage once (`useEffect` with `[]`) and dispatches `LOAD`.
- **Save on change:** a second `useEffect` with `[students, isLoading]` writes the list whenever it changes. It skips the save while `isLoading` is true, so the defaults never overwrite saved data.
- **Loading state:** `HomeScreen` shows an `ActivityIndicator` until loading finishes. The check sits after every hook.
- **Reset:** the Reset button in the title bar dispatches `RESET`, and the save effect persists it.
- **Location (Section 6, optional):** "Use My Location" on the Add Student form asks for permission, reads the position with `expo-location`, reverse-geocodes it to a city and stores it in the optional `location` field. The detail card shows it.

### Exercise 1: Clear All Data

The Statistics tab has a **Clear Storage** button. After a confirmation (`Alert.alert`, or `window.confirm` on web) it awaits `AsyncStorage.removeItem(STORAGE_KEY)` and then dispatches `RESET`.

### Exercise 2: Multiple Keys

Each student is stored under its own key, `@student_<id>`. `STORAGE_KEY` holds the ordered list of ids. Saving uses one `multiSet()` call and then removes the keys of deleted students with `multiRemove()`. Loading reads the ids and fetches every student with `multiGet()`. Data saved by the single-key version is still loaded and converted on the next save.

Trade-offs compared with one JSON blob:

- **Per-key:** a single student can be read or updated on its own, and one corrupt entry does not break the whole list. It needs more keys, an extra id list to keep the order, and clean-up of keys for removed students.
- **Single key:** one read and one write, very simple, and the order is kept automatically. Every change rewrites the whole list, which gets slower as the list grows.

### Exercise 3: Last Opened Timestamp

Right after the list is loaded, `StudentsProvider` saves `new Date().toISOString()` under `@last_opened`. The Statistics tab reads it in its own `useEffect([])` and shows "Last opened: [date/time]".

### Exercise 4: Output Tracing

1. **What is dispatched?** `{ type: "LOAD", payload: [{ id: "99", name: "Test User", ... }] }`: the parsed array from storage.
2. **`students` after the dispatch:** a one-item array containing only Test User. `LOAD` replaces the default 8 students.
3. **Does the save effect fire?** Not while `isLoading` is still `true`: the effect returns early. When `setIsLoading(false)` runs in `finally`, `isLoading` changes, so the save effect runs once and writes the same loaded list back. Nothing is lost.
4. **The user adds a student:** `{ type: "ADD_STUDENT", payload: newStudent }` is dispatched. `students` becomes a new array `[newStudent, Test User]` and `isLoading` is `false`, so the save effect fires and stores both students.

## Common Issues

- **Image renders but is invisible:** give the `Image` style an explicit `width` and `height`.
- **`Element type is invalid`:** you imported a default export with braces. Use `import StudentItem from "..."`.
- **`Cannot find module '../../data/students'`:** the `data/` folder must be in the project root, not inside `app/`.
- **`selectedStudent.id` is possibly null:** use optional chaining, `selectedStudent?.id`.
- **`VirtualizedList` warning:** don't nest a `FlatList` inside a `ScrollView`. Use `ListHeaderComponent` instead.

## Practice Exercises

Optional extensions to try:

1. **FlatList header:** add a `ListHeaderComponent` showing the total number of students and how many match the current search.
2. **Sort toggle:** add a button to the title bar that switches between A→Z and Z→A by name. Copy the array before sorting (`[...filtered].sort(...)`) so you never mutate state.
3. **Output tracing:** predict what `filtered` contains for different queries, without running the code.

## Git Workflow

Commit after each major section instead of all at once. Suggested commit points:

```bash
git commit -m "Add useDebounce custom hook, apply to search bar"
git commit -m "Wrap filtered list in useMemo, handleSelect in useCallback"
git commit -m "Add useRef + forwardRef for search bar auto-focus"
git commit -m "Add Statistics screen with useMemo dept breakdown and top skills"
```

## Branches

Each branch holds the finished code at the end of one lab session. Start a new lab from the branch of the previous session.

| Branch | State of the project |
| --- | --- |
| `week-02` | Directory list with search and tap-to-select detail card |
| `week-04` | Week 2 plus the AddStudent form (controlled inputs, live validation, fake async submit) |
| `week-05` | Week 4 plus global state with `useReducer` + `useContext`, an `add-student` route, and Remove Student |
| `week-06` | Starter for the Week 6 lab. Identical code to `week-05` |
| `week-06-complete` | Finished Week 6 lab: `useDebounce`, `useMemo`, `useCallback`, `useRef` auto-focus, and the Statistics tab |
| `async-starter` | Starter for the Week 7 lab (AsyncStorage). Identical code to `week-06-complete` |

Week 3 builds a separate app (NewsReader), so there is no `week-03` branch here.

Switch with `git checkout week-05`. The graded Lab Task of each week is not included in these branches.

## Course Information

- **Course:** Mobile Application Development with React Native & Expo
- **Instructor:** Md. Sazid Uddin
- **Department:** Computer Science, Faculty of Science and Technology, AIUB
- **Semester:** Fall 26-27
- **Session:** Week 7 (starter, code from Week 6)
