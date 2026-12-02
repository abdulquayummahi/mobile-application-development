# Student Directory: Advanced Hooks

The Student Directory with a faster search and a Statistics dashboard.

<p>
<img src="../../docs/screenshots/lab-6-advanced-hooks/01-debounced-search.png" width="220" alt="Debounced search"> <img src="../../docs/screenshots/lab-6-advanced-hooks/02-statistics.png" width="220" alt="Statistics">
</p>

## Features

- Debounced search through a reusable `useDebounce` hook, so the list only filters after typing pauses
- Memoized filtering with `useMemo` and a stable select handler with `useCallback`
- Search bar that focuses automatically, using `useRef` and `forwardRef`
- Statistics tab: total students, a department breakdown with percentage bars, and the top 5 skills
- Average skills per student, and a badge that shows how many students were just added or removed

## Built With

React Native · Expo SDK 54 · Expo Router · TypeScript

## Run

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go, or press `w` to open it in the browser.
