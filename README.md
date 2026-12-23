# Mobile App Development with React Native & Expo

A collection of nine mobile apps I built step by step with **React Native**, **Expo** and **TypeScript**. Each project adds a new real-world skill, from reusable components to navigation, form validation, global state, performance hooks, on-device storage, a REST API backend, and the camera and GPS.

![React Native](https://img.shields.io/badge/React_Native-0.81-61DAFB?logo=react&logoColor=white)
![Expo](https://img.shields.io/badge/Expo-SDK_54-000020?logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Platforms](https://img.shields.io/badge/Platforms-Android_·_iOS_·_Web-0D9488)


---

## Highlights

- **9 working apps** built with Expo Router, typed with TypeScript, and running on Android, iOS and the web.
- **Clean, reusable UI**: typed components, Flexbox layouts, lists with `FlatList`, and consistent styling.
- **Real app patterns**: tab and stack navigation, dynamic routes, controlled forms with live validation, and confirmation dialogs.
- **State management**: `useState`, `useReducer` + Context for app-wide state, and custom hooks.
- **Performance**: debounced search, `useMemo`, `useCallback` and `useRef`.
- **Persistence**: data saved on the device with AsyncStorage, so it survives app restarts.
- **Device features**: camera capture, photo library, QR scanning and GPS location, with permissions handled at every step.
- **Full-stack networking**: an Express REST API with full CRUD and server-side search, consumed through axios with loading and error states.

## Projects

| # | App | What it does | Key skills |
|---|---|---|---|
| 1 | [Student Card](Lab%201/StudentCard) | Profile cards with skill badges and a Follow button | Components, props, Flexbox, `useState` |
| 2 | [Student Directory](Lab%202/StudentDirectory) | Searchable student list with a tap-to-open detail card | `FlatList`, controlled inputs, derived state |
| 3 | [News Reader](Lab%203%20Task%201/NewsReader) | News feed with category filters, article pages and bookmarks | Expo Router tabs + stack, dynamic routes, header actions |
| 4 | [Add Student Form](Lab%204/StudentDirectory) | Adds students through a validated form | Form state, regex validation, `useEffect`, async submit |
| 5 | [Global State](Lab%205/StudentDirectory) | Add, remove and reset students from any screen | `useReducer`, Context, custom hooks, typed actions |
| 6 | [Advanced Hooks](Lab%206/StudentDirectory) | Debounced search and a Statistics dashboard | Custom hooks, `useMemo`, `useCallback`, `useRef`, `forwardRef` |
| 7 | [Offline Storage](Lab%207/StudentDirectory) | Keeps the directory after restarts, adds location | AsyncStorage, loading states, `expo-location` |
| 8 | [REST API](Lab%208/StudentDirectory) | Full-stack directory backed by an Express server | Express, REST, axios, CRUD, server-side search |
| 9 | [Camera & Location](Lab%209/StudentDirectory) | Profile photos, QR ID scanning and GPS location | `expo-camera`, `expo-location`, `expo-image-picker`, permissions |

## Screenshots

### 1 · Student Card
<p>
<img src="docs/screenshots/lab-1-student-card/01-profile-cards.png" width="220" alt="Profile cards"> <img src="docs/screenshots/lab-1-student-card/02-more-cards.png" width="220" alt="More profile cards">
</p>

### 2 · Student Directory
<p>
<img src="docs/screenshots/lab-2-student-directory/01-student-list.png" width="220" alt="Student list"> <img src="docs/screenshots/lab-2-student-directory/02-live-search.png" width="220" alt="Live search"> <img src="docs/screenshots/lab-2-student-directory/03-student-detail.png" width="220" alt="Student detail">
</p>

### 3 · News Reader
<p>
<img src="docs/screenshots/lab-3-news-reader/01-top-stories.png" width="220" alt="Top stories"> <img src="docs/screenshots/lab-3-news-reader/02-category-filter.png" width="220" alt="Category filter"> <img src="docs/screenshots/lab-3-news-reader/03-article-detail.png" width="220" alt="Article detail">
</p>

### 4 · Add Student Form
<p>
<img src="docs/screenshots/lab-4-add-student-form/01-student-list.png" width="220" alt="Student list"> <img src="docs/screenshots/lab-4-add-student-form/02-live-validation.png" width="220" alt="Live validation"> <img src="docs/screenshots/lab-4-add-student-form/03-valid-form.png" width="220" alt="Valid form">
</p>

### 5 · Global State
<p>
<img src="docs/screenshots/lab-5-global-state/01-student-list.png" width="220" alt="Student list with Reset"> <img src="docs/screenshots/lab-5-global-state/02-detail-with-remove.png" width="220" alt="Detail with Remove"> <img src="docs/screenshots/lab-5-global-state/03-add-student-screen.png" width="220" alt="Add student screen">
</p>

### 6 · Advanced Hooks
<p>
<img src="docs/screenshots/lab-6-advanced-hooks/01-debounced-search.png" width="220" alt="Debounced search"> <img src="docs/screenshots/lab-6-advanced-hooks/02-statistics.png" width="220" alt="Statistics">
</p>

### 7 · Offline Storage
<p>
<img src="docs/screenshots/lab-7-asyncstorage/01-persistent-list.png" width="220" alt="Persistent list"> <img src="docs/screenshots/lab-7-asyncstorage/02-statistics-clear-storage.png" width="220" alt="Statistics with Clear Storage"> <img src="docs/screenshots/lab-7-asyncstorage/03-add-student-location.png" width="220" alt="Add student with location">
</p>

### 8 · REST API
<p>
<img src="docs/screenshots/lab-8-rest-api/01-list-from-api.png" width="220" alt="Student list loaded from the API"> <img src="docs/screenshots/lab-8-rest-api/02-server-search.png" width="220" alt="Server-side search"> <img src="docs/screenshots/lab-8-rest-api/03-edit-bio.png" width="220" alt="Editing a bio">
</p>

### 9 · Camera & Location
<p>
<img src="docs/screenshots/lab-9-device-apis/02-camera.png" width="220" alt="Live camera preview"> <img src="docs/screenshots/lab-9-device-apis/03-photo-and-location.png" width="220" alt="Form with photo and location"> <img src="docs/screenshots/lab-9-device-apis/04-open-in-maps.png" width="220" alt="Student detail with Open in Maps">
</p>

<sub>Screenshots are taken from the web build at phone size. Profile photos are shown as placeholders.</sub>

## Tech Stack

| Area | Tools |
|---|---|
| Framework | React Native 0.81, Expo SDK 54 |
| Language | TypeScript |
| Navigation | Expo Router (file-based tabs and stacks) |
| State | React hooks, `useReducer` + Context |
| Storage | AsyncStorage |
| Backend | Node.js, Express, REST, axios |
| Device APIs | `expo-camera`, `expo-location`, `expo-image-picker` |
| Quality | ESLint, TypeScript type-checking |
| Version control | Git and GitHub |

## Run a Project

You need [Node.js](https://nodejs.org/) (LTS) and the [Expo Go](https://expo.dev/go) app on your phone, or a web browser.

```bash
git clone https://github.com/abdulquayummahi/mobile-application-development.git
cd "mobile-application-development/Lab 7/StudentDirectory"
npm install
npx expo start
```

Scan the QR code with Expo Go, or press `w` to open it in the browser. Every project runs the same way. Labs 8 and 9 also need their server running: `cd server && npm install && npm start` in a second terminal.

## Repository Structure

```
mobile-application-development/
├── Lab 1/StudentCard/            Student Card
├── Lab 2/StudentDirectory/       Student Directory
├── Lab 3 Task 1/NewsReader/      News Reader
├── Lab 4/StudentDirectory/       Add Student Form
├── Lab 5/StudentDirectory/       Global State
├── Lab 6/StudentDirectory/       Advanced Hooks
├── Lab 7/StudentDirectory/       Offline Storage
├── Lab 8/StudentDirectory/       REST API (app + server/)
├── Lab 9/StudentDirectory/       Camera & Location (app + server/)
└── docs/screenshots/             App screenshots
```

## Progress

- [x] Components, props and layout
- [x] Lists, search and detail views
- [x] Navigation with Expo Router
- [x] Forms and validation
- [x] Global state with `useReducer` + Context
- [x] Performance hooks
- [x] On-device storage with AsyncStorage
- [x] REST API with an Express server and axios
- [x] Camera, QR scanning and location
