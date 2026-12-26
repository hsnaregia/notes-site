const STORAGE_KEY = 'notes';
const noteArea = document.getElementById('noteArea');
const addButton = document.getElementById('addButton');
const monthNames = [
  'ژانویه', 'فوریه', 'مارس', 'آوریل', 'می', 'ژوئن',
  'ژوئیه', 'اوت', 'سپتامبر', 'اکتبر', 'نوامبر', 'دسامبر',
];

function readNotes() {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    if (!Array.isArray(value)) return [];

    return value
      .map((note, index) => {
        if (!note || typeof note !== 'object' || Array.isArray(note)) return null;

        const text = typeof note.text === 'string' ? note.text : '';
        const createdAt = note.createdAt ?? note.date ?? new Date().toISOString();
        const date = new Date(createdAt);
        const validDate = Number.isNaN(date.getTime())
          ? new Date().toISOString()
          : date.toISOString();

        return {
          id: typeof note.id === 'string' && note.id
            ? note.id
            : `restored-${index}-${Date.now()}`,
          createdAt: validDate,
          text,
        };
      })
      .filter(Boolean);
  } catch (error) {
    console.error('Could not read saved notes:', error);
    return [];
  }
}

let notes = readNotes();

function saveNotes() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  } catch (error) {
    console.error('Could not save notes:', error);
    alert('یادداشت ذخیره نشد. فضای ذخیره‌سازی مرورگر را بررسی کن.');
  }
}

function formatDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'تاریخ نامشخص';
  const day = date.getDate();
  const month = monthNames[date.getMonth()];
  const year = date.getFullYear();
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes}   ${day}، ${month}، ${year}`;
}

function renderNote(note) {
  const noteElement = document.createElement('article');
  noteElement.className = 'note';

  const top = document.createElement('div');
  top.className = 'top';

  const date = document.createElement('div');
  date.className = 'date';
  const time = document.createElement('div');
  time.className = 'time';
  time.textContent = formatDate(note.createdAt);
  date.appendChild(time);

  const deleteButton = document.createElement('button');
  deleteButton.type = 'button';
  deleteButton.className = 'delete';
  deleteButton.textContent = 'delete';
  deleteButton.setAttribute('aria-label', 'Delete note');
  deleteButton.addEventListener('click', () => {
    notes = notes.filter((item) => item.id !== note.id);
    saveNotes();
    noteElement.remove();
  });

  const editButton = document.createElement('button');
  editButton.type = 'button';
  editButton.className = 'edit';
  editButton.textContent = 'edit';

  const writing = document.createElement('div');
  writing.className = 'writing';
  writing.contentEditable = 'false';
  writing.setAttribute('role', 'textbox');
  writing.setAttribute('aria-label', 'Note content');
  writing.textContent = note.text || '';

  editButton.addEventListener('click', () => {
    const editing = writing.contentEditable === 'true';
    if (editing) {
      writing.contentEditable = 'false';
      note.text = writing.textContent.trim();
      saveNotes();
      editButton.textContent = 'edit';
    } else {
      writing.contentEditable = 'true';
      editButton.textContent = 'save';
      writing.focus();
    }
  });

  writing.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
      event.preventDefault();
      editButton.click();
    }
  });

  const down = document.createElement('div');
  down.className = 'down';
  down.appendChild(writing);
  top.append(date, deleteButton, editButton);
  noteElement.append(top, down);
  return noteElement;
}

function renderNotes() {
  noteArea.replaceChildren();
  notes.forEach((note) => noteArea.appendChild(renderNote(note)));
}

function addNote() {
  const note = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    createdAt: new Date().toISOString(),
    text: '',
  };
  notes.unshift(note);
  saveNotes();
  const element = renderNote(note);
  noteArea.prepend(element);
  const writing = element.querySelector('.writing');
  const editButton = element.querySelector('.edit');
  writing.contentEditable = 'true';
  editButton.textContent = 'save';
  writing.focus();
}

addButton.addEventListener('click', addNote);
renderNotes();
