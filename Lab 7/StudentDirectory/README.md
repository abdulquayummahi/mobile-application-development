# Student Directory: Offline Storage

The Student Directory that remembers its data. Added or removed students are still there after the app is closed and reopened.

<p>
<img src="../../docs/screenshots/lab-7-asyncstorage/01-persistent-list.png" width="220" alt="Persistent list"> <img src="../../docs/screenshots/lab-7-asyncstorage/02-statistics-clear-storage.png" width="220" alt="Statistics with Clear Storage"> <img src="../../docs/screenshots/lab-7-asyncstorage/03-add-student-location.png" width="220" alt="Add student with location">
</p>

## Features

- Saves the student list on the device with AsyncStorage and loads it on startup
- Loading spinner while saved data is read, so default data never flashes on screen
- Each student stored under its own key, written and read in batches with `multiSet` and `multiGet`
- Reset and Clear Storage actions, both with a confirmation dialog
- "Last opened" time shown on the Statistics tab
- Optional "Use My Location" button that fills in the city with `expo-location`

## Design Notes

Storing one key per student lets a single record be read or updated on its own, and one damaged entry cannot break the whole list. The cost is more keys, an id list to keep the order, and clean-up of keys for removed students. A single JSON key is simpler, but every change rewrites the whole list.

## Built With

React Native · Expo SDK 54 · Expo Router · TypeScript · AsyncStorage · expo-location

## Run

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go, or press `w` to open it in the browser.
