// scripts/main.js
import { loadRecords, saveRecords, initRecords } from "./storage.js";
import { addRecord, updateRecord, deleteRecord, records, setCap } from "./state.js";
import { renderRecords, setSearchRegex, setSort } from "./ui.js";
import { validateRecord } from "./validators.js";
import { compileRegex } from "./search.js";

// --- Initialize seed data ---
(async function initApp() {
  try {
    const res = await fetch("../seed.json"); // adjust path: seed.json is next to index.html
    const seedData = await res.json();
    initRecords(seedData); // saves to localStorage if empty
    renderRecords();
  } catch (err) {
    console.error("Failed to load seed.json:", err);
  }
})();

// --- Form: Add/Edit Expense ---
const form = document.querySelector("#expense-form");
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const data = {
    description: form.description.value.trim(),
    category: form.category.value.trim(),
    amount: parseFloat(form.amount.value),
    date: form.date.value,
  };

  // remove old error messages
  form.querySelectorAll(".error-msg")?.forEach(el => el.remove());

  const { valid, errors } = validateRecord(data);
  if (!valid) {
    Object.entries(errors).forEach(([field, msg]) => {
      const span = document.createElement("span");
      span.className = "error-msg";
      span.textContent = msg;
      form[field].after(span);
    });
    return;
  }

  if (form.dataset.editId) {
    updateRecord(form.dataset.editId, data);
    delete form.dataset.editId;
  } else {
    addRecord({
      id: "txn_" + Date.now(),
      ...data,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
  }

  form.reset();
  renderRecords();
});

// --- Search ---
const searchInput = document.querySelector("#search-input");
searchInput.addEventListener("input", (e) => {
  const regex = compileRegex(e.target.value);
  setSearchRegex(regex);
});

// --- Sorting ---
["description", "category", "amount", "date"].forEach((field, i) => {
  document.querySelectorAll("#records-table th")[i].addEventListener("click", () => {
    setSort(field);
  });
});

// --- Spending Cap ---
const capInput = document.querySelector("#spending-cap");
capInput.addEventListener("input", (e) => {
  setCap(parseFloat(e.target.value) || 0);
  renderRecords();
});

// --- JSON Export ---
document.querySelector("#export-btn").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(records, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "finance_records.json";
  a.click();
  URL.revokeObjectURL(url);
});

// --- JSON Import ---
document.querySelector("#import-file").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (ev) => {
    try {
      const data = JSON.parse(ev.target.result);
      if (!Array.isArray(data)) throw new Error("Invalid JSON structure");
      saveRecords(data);
      renderRecords();
      document.querySelector("#import-msg").textContent = "Import successful!";
    } catch (err) {
      document.querySelector("#import-msg").textContent = "Import failed: " + err.message;
    }
  };
  reader.readAsText(file);
});
