# News Reader

A news app with a Top Stories feed, category filters, full article pages and a Bookmarks tab.

<p>
<img src="../../docs/screenshots/lab-3-news-reader/01-top-stories.png" width="220" alt="Top stories"> <img src="../../docs/screenshots/lab-3-news-reader/02-category-filter.png" width="220" alt="Category filter"> <img src="../../docs/screenshots/lab-3-news-reader/03-article-detail.png" width="220" alt="Article detail">
</p>

## Features

- Tab navigation (Home and Bookmarks) with a stack inside the Home tab
- Category pills that filter the feed, with a live story count
- Article pages opened through a dynamic route (`[id].tsx`)
- Article title shown in the header, set with `navigation.setOptions`
- Bookmark toggle button in the header

## Built With

React Native · Expo SDK 54 · Expo Router · TypeScript

## Run

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go, or press `w` to open it in the browser.
