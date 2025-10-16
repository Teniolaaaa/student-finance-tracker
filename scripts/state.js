// scripts/state.js
import { loadRecords, saveRecords } from "./storage.js";

export let records = loadRecords();  // load existing records from localStorage
let spendingCap = 0;

// Add a new record
export const addRecord = (record) => {
  records.push(record);
  saveRecords(records);
};

// Update an existing record by ID
export const updateRecord = (id, updated) => {
  records = records.map(r => r.id === id ? { ...r, ...updated, updatedAt: new Date().toISOString() } : r);
  saveRecords(records);
};

// Delete a record by ID
export const deleteRecord = (id) => {
  records = records.filter(r => r.id !== id);
  saveRecords(records);
};

// Set spending cap
export const setCap = (cap) => {
  spendingCap = cap;
};

// Get current spending cap
export const getCap = () => spendingCap;
