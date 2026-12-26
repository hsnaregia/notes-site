# Notes Site

A simple Persian-language note-taking application built with vanilla JavaScript, HTML, and CSS. Notes are stored locally in the browser.

## Features

- Create, edit, and delete notes
- Save notes automatically to LocalStorage
- Preserve notes after a page reload
- Store an individual creation timestamp for each note
- Restore legacy date fields and generate safe IDs for older records
- Recover invalid timestamps without discarding note content
- Display dates using the app's Persian month labels
- Handle invalid or unavailable LocalStorage data gracefully
- Keyboard shortcut: Ctrl/Cmd + Enter to save an edited note

## Tech Stack

- HTML
- CSS
- Vanilla JavaScript ES modules
- Browser LocalStorage
- Node.js built-in test runner

## Getting Started

Requirements: Node.js 22 or later.

Run a local static server from the repository root:

```bash
python -m http.server 8000
```

Open `http://localhost:8000`.

## Tests

Run the pure note utility tests:

```bash
node --test
```

The tests cover note normalization, legacy date migration, invalid timestamp recovery, and note creation IDs.

## Data and Privacy

Notes are stored only in the current browser using LocalStorage. They are not uploaded to a server or synchronized between devices. Clearing browser storage can permanently remove saved notes, so export or back up important content separately.

## Project Structure

```text
notes-site/
├── index.html
├── main.js
├── note-utils.mjs
├── package.json
├── style.css
└── tests/
    └── note-utils.test.mjs
```

## Continuous Integration

GitHub Actions checks JavaScript module syntax and runs the note utility tests on pull requests and pushes to `main`. Note rendering and actual LocalStorage behavior still need browser verification.
