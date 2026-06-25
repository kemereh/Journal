fetch("/visit", { method: "POST" });

function saveEntry() {
  const text = document.getElementById("entry").value;
  if (!text.trim()) return;

  const entries = JSON.parse(localStorage.getItem("journal")) || [];
  entries.push({
    date: new Date().toLocaleString(),
    text: text,
  });

  localStorage.setItem("journal", JSON.stringify(entries));
  document.getElementById("entry").value = "";
  loadEntries();
}

function loadEntries() {
  const entries = JSON.parse(localStorage.getItem("journal")) || [];
  const container = document.getElementById("entries");
  container.innerHTML = "";

  entries.reverse().forEach((entry) => {
    container.innerHTML += `
      <div class="entry">
        <strong>${entry.date}</strong><br />
        ${entry.text}
      </div>
    `;
  });
}

loadEntries();
