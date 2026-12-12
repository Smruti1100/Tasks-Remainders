# Tasks & Reminders PWA

A lightweight, AMOLED-dark To-Do List and Reminders Progressive Web App (PWA) built with vanilla HTML, CSS, and JavaScript. Designed to work completely offline with local browser storage and install directly to Android or desktop home screens.

## Features

- **Task Management:** Add, check off, and delete tasks with a live pending counter.
- **Optional Time Reminders:** Attach a time (`HH:MM`) to any task to trigger an in-app alert and highlight the card when due.
- **Offline-First Persistence:** All tasks are saved locally via `localStorage`—no backend or account required.
- **Installable PWA:** Includes a Web App Manifest and Service Worker (`sw.js`) for offline caching and standalone full-screen launch.
- **AMOLED Dark Theme:** Pure black (`#000000`) background optimized for OLED screens.

## Tech Stack

- **HTML5** – Semantic structure and native time picker
- **CSS3** – Flexbox layout, CSS variables (`:root`), and dark-mode styling
- **JavaScript (ES6)** – DOM manipulation, `localStorage`, `setInterval` reminder checks, and Service Worker registration

**Live Demo:** https://smruti1100.github.io/todo-app/

## Project Structure

```text
todo-app/
├── index.html      # App layout and manifest link
├── style.css       # AMOLED dark theme and responsive styles
├── app.js          # Task logic, localStorage, reminders, and SW registration
├── manifest.json   # PWA metadata and icon definitions
├── sw.js           # Service Worker for offline caching
├── icon-192.png    # 192x192 app icon
├── icon-512.png    # 512x512 app icon
└── README.md
