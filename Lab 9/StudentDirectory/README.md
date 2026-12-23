# Student Directory: REST API

A full-stack version of the Student Directory. A React Native app talks to an Express REST API, so every list, search, add, edit and delete goes over HTTP.

<p>
<img src="../../docs/screenshots/lab-8-rest-api/01-list-from-api.png" width="200" alt="Student list loaded from the API"> <img src="../../docs/screenshots/lab-8-rest-api/02-server-search.png" width="200" alt="Server-side search"> <img src="../../docs/screenshots/lab-8-rest-api/03-edit-bio.png" width="200" alt="Editing a bio"> <img src="../../docs/screenshots/lab-8-rest-api/04-bio-saved.png" width="200" alt="Bio saved through PATCH"> <img src="../../docs/screenshots/lab-8-rest-api/05-connection-error.png" width="200" alt="Connection error screen">
</p>

## Features

- **Express server** with an in-memory data store and JSON responses
- **Shared axios client** with a base URL and timeout, detecting the right server address for web, phone and emulator
- **Load on start** with loading and connection-error screens
- **Add and remove** students through `POST` and `DELETE`; the app updates only after the server confirms
- **Fresh details:** opening a student refetches it with `GET /students/:id`
- **Edit Bio:** an inline editor saves only the changed field with `PATCH`, then updates the app through an `UPDATE_STUDENT` reducer action
- **Server-side search** with `?q=`, debounced as you type, with stale responses ignored

## API

| Method | Route | Description | Success |
|---|---|---|---|
| GET | `/students` | All students | 200 |
| GET | `/students?q=term` | Students whose name or department contains the term | 200 |
| GET | `/students/:id` | One student | 200, or 404 |
| POST | `/students` | Create a student (`name`, `studentId` and `department` required) | 201, or 400 |
| PATCH | `/students/:id` | Update only the fields sent (`name`, `studentId`, `department`, `bio`, `skills`) | 200, 400 or 404 |
| DELETE | `/students/:id` | Remove a student | 204, or 404 |

## Design Notes: Server-side vs Client-side Search

**Server-side (used here):** the server filters and returns only matching students.

- Scales to large lists, because the phone never downloads or scans the full data set
- Search rules live in one place and stay the same for every client
- Each search is a network request, so it needs debouncing, a loading state and error handling, and it does not work offline

**Client-side:** the app filters the list it already has in memory.

- Instant results with no extra requests, and it works offline
- Only practical when the whole list fits comfortably on the device, and the list can go stale until it is reloaded

## Run

The app and the server run in two terminals.

```bash
cd server
npm install
npm start
```

```bash
npm install
npx expo start
```

Press `w` to open the app in the browser, or scan the QR code with Expo Go. On a phone, the phone and the computer must be on the same Wi-Fi; the app finds the server automatically. With `--tunnel`, or if it cannot connect, set `EXPO_PUBLIC_API_URL` to your computer's address, for example `http://192.168.1.5:3000`. The server keeps data in memory, so it resets to the 10 sample students when restarted.

## Built With

React Native · Expo SDK 54 · Expo Router · TypeScript · Express · axios
