// search.js

/**
 * Safely compile a regex from user input
 * @param {string} input - The user-provided pattern
 * @param {string} flags - Regex flags, default "i" for case-insensitive
 * @returns {RegExp|null}
 */
export function compileRegex(input, flags = "i") {
  try {
    return input ? new RegExp(input, flags) : null;
  } catch {
    return null; // invalid regex returns null
  }
}

/**
 * Highlight all matches in text using <mark> for accessibility
 * @param {string} text - The text to highlight
 * @param {RegExp|null} regex - Compiled regex pattern
 * @returns {string} - Text with <mark> around matches
 */
export function highlight(text, regex) {
  if (!regex) return text;
  return text.replace(regex, match => `<mark>${match}</mark>`);
}
