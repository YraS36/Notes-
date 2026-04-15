let notes = JSON.parse(localStorage.getItem('notes')) || [];

function saveData() {
  localStorage.setItem('notes', JSON.stringify(notes));
}

function renderNotes(list = notes) {
  const container = document.getElementById('notes');
  container.innerHTML = '';

  list.forEach((note, index) => {
    const div = document.createElement('div');
    div.className = 'note';

    div.innerHTML = `
      <h3 contenteditable="true" onblur="editNote(${index}, 'title', this.innerText)">
        ${note.title}
      </h3>
      <p contenteditable="true" onblur="editNote(${index}, 'content', this.innerText)">
        ${note.content}
      </p>
      <button onclick="deleteNote(${index})">Видалити</button>
    `;

    container.appendChild(div);
  });
}

function addNote() {
  const title = document.getElementById('title').value;
  const content = document.getElementById('content').value;

  if (!title || !content) return;

  notes.push({ title, content });
  saveData();
  renderNotes();

  document.getElementById('title').value = '';
  document.getElementById('content').value = '';
}

function deleteNote(index) {
  notes.splice(index, 1);
  saveData();
  renderNotes();
}

function editNote(index, field, value) {
  notes[index][field] = value;
  saveData();
}

function searchNotes() {
  const query = document.getElementById('search').value.toLowerCase();

  const filtered = notes.filter(note =>
    note.title.toLowerCase().includes(query) ||
    note.content.toLowerCase().includes(query)
  );

  renderNotes(filtered);
}

// API (цитати)
async function loadQuote() {
  try {
    const res = await fetch('https://api.quotable.io/random');
    const data = await res.json();
    document.getElementById('quoteText').innerText = data.content;
  } catch {
    document.getElementById('quoteText').innerText = 'Не вдалося завантажити цитату';
  }
}

// Ініціалізація
renderNotes();
loadQuote();