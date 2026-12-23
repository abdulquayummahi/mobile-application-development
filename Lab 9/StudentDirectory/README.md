# Student Directory: Camera & Location

The Student Directory with real device features. Students take a profile photo, scan their ID card and fill in their city from GPS, and everything is saved through the REST API.

<p>
<img src="../../docs/screenshots/lab-9-device-apis/01-add-student.png" width="200" alt="Add student form"> <img src="../../docs/screenshots/lab-9-device-apis/02-camera.png" width="200" alt="Live camera preview"> <img src="../../docs/screenshots/lab-9-device-apis/03-photo-and-location.png" width="200" alt="Form with photo and location"> <img src="../../docs/screenshots/lab-9-device-apis/04-open-in-maps.png" width="200" alt="Student detail with Open in Maps"> <img src="../../docs/screenshots/lab-9-device-apis/05-scan-id.png" width="200" alt="Scanning a student ID">
</p>

## Features

- **Profile photo** from the live camera or the photo library, with preview, retake and remove
- **Scan ID:** reads a QR code and fills in the Student ID, ignoring codes in the wrong format
- **Use My Location:** turns the GPS position into a city name, or shows coordinates when no name is available
- **Open in Maps** from any student with a saved location
- **Permissions handled properly:** asked only when needed, with a clear message on refusal and an Open Settings button when access is blocked
- **Express API** that stores the photo, location and coordinates, with a 5 MB request limit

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

Scan the QR code with Expo Go. The phone and the computer must be on the same Wi-Fi. With `--tunnel`, or if the app cannot connect, set `EXPO_PUBLIC_API_URL` to your computer's address, for example `http://192.168.1.5:3000`. The server keeps data in memory, so it resets to the 10 sample students when restarted.

## Built With

React Native · Expo SDK 54 · Expo Router · TypeScript · expo-camera · expo-location · expo-image-picker · Express · axios
