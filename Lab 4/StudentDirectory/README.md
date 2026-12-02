# Student Directory: Add Student Form

The Student Directory with a form for adding new students, validated live as you type.

<p>
<img src="../../docs/screenshots/lab-4-add-student-form/01-student-list.png" width="220" alt="Student list"> <img src="../../docs/screenshots/lab-4-add-student-form/02-live-validation.png" width="220" alt="Live validation"> <img src="../../docs/screenshots/lab-4-add-student-form/03-valid-form.png" width="220" alt="Valid form">
</p>

## Features

- Controlled form fields kept in one state object
- Live validation with regex rules for the student ID and email
- Errors shown only after a field is touched or Submit is pressed
- Bio character counter, Cancel button and a disabled Submit until the form is valid
- Simulated network request with a loading spinner, cleaned up if the screen closes

## Built With

React Native · Expo SDK 54 · Expo Router · TypeScript

## Run

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go, or press `w` to open it in the browser.
