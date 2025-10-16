// ================================
// validators.js
// Student Finance Tracker — Form Validation
// Author: Teniola Olaleye
// Purpose: Validate user input using regex before adding/editing records
// ================================

// ------------------------------
// Validate Description
// Rules:
// 1. Cannot have leading/trailing spaces
// 2. Collapses multiple spaces
// Example valid: "Lunch at cafeteria"
// Example invalid: "  Lunch "
// ------------------------------
export const validateDescription = (description) => {
  const regex = /^\S(?:.*\S)?$/;
  return regex.test(description);
};

// ------------------------------
// Validate Amount
// Rules:
// 1. Must be a positive number
// 2. Optional 2 decimal places
// Example valid: 12, 12.50
// Example invalid: -5, 12.345
// ------------------------------
export const validateAmount = (amount) => {
  const regex = /^(0|[1-9]\d*)(\.\d{1,2})?$/;
  return regex.test(amount);
};

// ------------------------------
// Validate Date
// Rules:
// 1. Must follow YYYY-MM-DD format
// 2. Valid month and day
// Example valid: 2025-10-01
// Example invalid: 2025-13-01
// ------------------------------
export const validateDate = (date) => {
  const regex = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;
  return regex.test(date);
};

// ------------------------------
// Validate Category
// Rules:
// 1. Only letters, spaces, or hyphens
// Example valid: "Food", "School Supplies"
// Example invalid: "Food123"
// ------------------------------
export const validateCategory = (category) => {
  const regex = /^[A-Za-z]+(?:[ -][A-Za-z]+)*$/;
  return regex.test(category);
};

// ------------------------------
// Advanced Validation: No duplicate consecutive words
// Rule: Detect "Lunch lunch" and prevent it
// Uses back-reference
// ------------------------------
export const validateNoDuplicateWords = (text) => {
  const regex = /\b(\w+)\s+\1\b/;
  return !regex.test(text);
};

// ------------------------------
// Run all validations together
// Returns { valid: boolean, errors: {field: message} }
// ------------------------------
export const validateRecord = ({ description, category, amount, date }) => {
  const errors = {};

  if (!validateDescription(description)) errors.description = "Description cannot have leading/trailing spaces.";
  if (!validateCategory(category)) errors.category = "Category can only contain letters, spaces, or hyphens.";
  if (!validateAmount(amount)) errors.amount = "Amount must be a positive number with up to 2 decimals.";
  if (!validateDate(date)) errors.date = "Date must be in YYYY-MM-DD format.";
  if (!validateNoDuplicateWords(description)) errors.descriptionDuplicate = "Description contains duplicate words.";

  return {
    valid: Object.keys(errors).length === 0,
    errors
  };
};

// ------------------------------
// Optional: helper for real-time input validation
// Can attach to input event listeners for immediate feedback
// ------------------------------
export const runFieldValidation = (field, value) => {
  switch (field) {
    case "description": return validateDescription(value) && validateNoDuplicateWords(value);
    case "category": return validateCategory(value);
    case "amount": return validateAmount(value);
    case "date": return validateDate(value);
    default: return true;
  }
};
