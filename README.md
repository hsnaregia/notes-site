# Notes Site

A simple Persian-language note-taking application built with vanilla JavaScript, HTML, and CSS. Notes are stored locally in the browser.

## Features

- Create, edit, and delete notes
- Save notes automatically to LocalStorage
- Preserve notes after a page reload
- Store an individual creation timestamp for each note
- Display dates using the app's Persian month labels
- Validate restored note records and recover invalid dates
- Handle invalid or unavailable LocalStorage data gracefully
- Keyboard shortcut: Ctrl/Cmd + Enter to save an edited note

## Tech Stack

- HTML
- CSS
- Vanilla JavaScript
- Browser LocalStorage

## Getting Started

No dependencies or build tools are required.

Run a local static server from the repository root:

```bash
python -m http.server 8000
```

Open `http://localhost:8000`.

## Data and Privacy

Notes are stored only in the current browser using LocalStorage. They are not uploaded to a server or synchronized between devices. Clearing browser storage can permanently remove saved notes, so export or back up important content separately.

## Project Structure

```text
notes-site/
├── index.html
├── main.js
├── style.css
└── README.md
```

## Continuous Integration

GitHub Actions runs `node --check main.js` on pull requests and pushes to `main`. This checks syntax only; persistent editing behavior still needs browser validation.
