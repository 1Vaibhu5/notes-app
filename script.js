const noteInput = document.getElementById("noteInput");
const addBtn = document.getElementById("addBtn");
const notesContainer = document.getElementById("notesContainer");
const searchInput = document.getElementById("search");

let notes = JSON.parse(localStorage.getItem("notes")) || [];

function renderNotes() {
  notesContainer.innerHTML = "";

  const sortedNotes = [...notes].sort((a, b) => b.pinned - a.pinned);

  sortedNotes.forEach((note, index) => {
    const div = document.createElement("div");
    div.className = "note";
    div.innerHTML = `
      <p>${note.text}</p>
      <button onclick="deleteNote(${index})">Delete</button>
      <button onclick="pinNote(${index})">${note.pinned ? "Unpin" : "Pin"}</button>
    `;
    notesContainer.appendChild(div);
  });

  localStorage.setItem("notes", JSON.stringify(notes));
}

addBtn.addEventListener("click", () => {
  if (noteInput.value.trim() === "") return alert("Write something!");

  notes.push({
    text: noteInput.value,
    pinned: false,
  });

  noteInput.value = "";
  renderNotes();
});

function deleteNote(index) {
  notes.splice(index, 1);
  renderNotes();
}

function pinNote(index) {
  notes[index].pinned = !notes[index].pinned;
  renderNotes();
}

searchInput.addEventListener("input", function () {
  const value = this.value.toLowerCase();
  document.querySelectorAll(".note").forEach(note => {
    note.style.display = note.innerText.toLowerCase().includes(value)
      ? "block"
      : "none";
  });
});

function exportTXT() {
  const data = notes.map(n => n.text).join("\n\n");
  const blob = new Blob([data], { type: "text/plain" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "my-notes.txt";
  link.click();
}

renderNotes();
