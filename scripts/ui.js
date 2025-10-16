// scripts/ui.js
import { records, deleteRecord, getCap } from "./state.js";

const tableBody = document.querySelector("#records-table tbody");
const totalAmountEl = document.querySelector("#total-amount");
const capMessageEl = document.querySelector("#cap-message");

let searchRegex = null;
let currentSort = { field: null, asc: true };

// Set search regex
export const setSearchRegex = (regex) => {
  searchRegex = regex;
  renderRecords();
};

// Set sorting
export const setSort = (field) => {
  if (currentSort.field === field) currentSort.asc = !currentSort.asc;
  else {
    currentSort.field = field;
    currentSort.asc = true;
  }
  renderRecords();
};

// Render all records
export const renderRecords = () => {
  tableBody.innerHTML = "";

  let filtered = records;

  // Apply search if regex exists
  if (searchRegex) {
    filtered = filtered.filter(r =>
      searchRegex.test(r.description) ||
      searchRegex.test(r.category) ||
      searchRegex.test(String(r.amount)) ||
      searchRegex.test(r.date)
    );
  }

  // Apply sorting
  if (currentSort.field) {
    filtered.sort((a, b) => {
      const valA = a[currentSort.field];
      const valB = b[currentSort.field];
      if (typeof valA === "string") return currentSort.asc ? valA.localeCompare(valB) : valB.localeCompare(valA);
      return currentSort.asc ? valA - valB : valB - valA;
    });
  }

  // Populate table
  filtered.forEach(r => {
    const tr = document.createElement("tr");

    // Highlight matches in search
    const highlight = (text) => {
      if (!searchRegex) return text;
      return text.replace(searchRegex, match => `<mark>${match}</mark>`);
    };

    tr.innerHTML = `
      <td>${highlight(r.description)}</td>
      <td>${highlight(r.category)}</td>
      <td>${r.amount.toFixed(2)}</td>
      <td>${r.date}</td>
      <td>
        <button class="edit-btn" data-id="${r.id}">Edit</button>
        <button class="delete-btn" data-id="${r.id}">Delete</button>
      </td>
    `;
    tableBody.appendChild(tr);
  });

  // Attach delete/edit events
  tableBody.querySelectorAll(".delete-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      if (confirm("Are you sure you want to delete this expense?")) {
        deleteRecord(btn.dataset.id);
        renderRecords();
      }
    });
  });

  // Update dashboard
  const total = filtered.reduce((sum, r) => sum + r.amount, 0);
  totalAmountEl.textContent = total.toFixed(2);

  const cap = getCap();
  if (cap > 0) {
    if (total > cap) capMessageEl.textContent = `Warning! You exceeded your spending cap of $${cap.toFixed(2)}.`;
    else capMessageEl.textContent = `You are within your spending cap of $${cap.toFixed(2)}.`;
  } else {
    capMessageEl.textContent = "";
  }
};
