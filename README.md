# Teniola's Student Finance Tracker

A simple, responsive web application to track personal expenses, with features like adding, editing, deleting expenses, search, sorting, spending cap alerts, and JSON import/export.

---

## **Features**

- **Add/Edit/Delete Expenses:** Keep track of your daily spending.
- **Dashboard:** Shows total amount spent and spending cap alerts.
- **Search:** Real-time regex search across all fields with highlighted matches.
- **Sorting:** Click on table headers to sort by description, category, amount, or date.
- **Spending Cap:** Set a budget; warns if you exceed it.
- **JSON Import/Export:** Backup and restore your expenses.

---

## **Folder Structure**

student-finance/
│
├─ index.html
├─ main.css
├─ seed.json
└─ scripts/
├─ main.js
├─ state.js
├─ ui.js
├─ validators.js
├─ storage.js
└─ search.js

---

## **Getting Started**

1. Clone the repository or download the files.
2. Open `index.html` using **Live Server** in VS Code.
3. The app initializes with `seed.json`.
4. You can now add, edit, delete expenses, and see the dashboard update in real-time.

---

## **Usage**

1. **Adding Expense:** Fill in description, category, amount, date → click `Save Expense`.
2. **Editing Expense:** Click `Edit` button in the table, update the fields, then `Save Expense`.
3. **Deleting Expense:** Click `Delete` button in the table.
4. **Search:** Type in the search box; matches are highlighted in yellow.
5. **Spending Cap:** Enter a number in the cap input; dashboard warns if exceeded.
6. **Import/Export JSON:** Export your data as a file, or import to restore.

---

## **Accessibility**

- Skip-link to jump to main content.
- ARIA roles and live regions for dashboard and import messages.
  
- ## Demo Video
- 

🎥 Demo Video

 ## Demo Video

The following video demonstrates the functionality of the Student Finance Tracker application. While there is no narration, the video showcases the key features and interactions of the app.

**Video Highlights:**

1. Navigation & Keyboard Flow
2. Add/Edit/Delete Expenses
3. Search Functionality
4. Sorting Expenses
5. Spending Cap Alerts
6. JSON Import/Export
7. Responsive Design
8. 
[Watch the Demo Video] https://youtu.be/u3GfwGejzYY


## **Technical Notes**

- Pure **HTML, CSS, and JS**.
- Uses **LocalStorage** for persistence.
- Modular JS structure: `state.js`, `ui.js`, `validators.js`, etc.
