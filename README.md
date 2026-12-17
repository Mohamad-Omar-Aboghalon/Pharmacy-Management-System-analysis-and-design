# 💊 Pharmacy Management System
<img width="1672" height="941" alt="صيدلي يعمل على نظام إدارة الصيدلية" src="https://github.com/user-attachments/assets/b6b39bf8-3247-462e-af57-5c46947b42b5" />

[live Demo](https://mohamad-omar-aboghalon.github.io/Pharmacy-Management-System-analysis-and-design/) (username: admin, password: admin123)

A front-end web application for managing a pharmacy's medicines, suppliers, purchases, sales and stock levels.
Built with **vanilla HTML, CSS and JavaScript** (no frameworks, no build step) and designed to match the
project's UI documentation screen by screen.

> **Note:** This is a front-end prototype. All data lives in memory and resets when the page is refreshed.

---

## ✨ Features

- **Authentication screen** with input validation and error messages
- **Dashboard** with summary cards, low-stock alerts, expiry alerts, a stock-status donut chart and recent activity
- **Medicines** – list, search, filter by category/status, add, edit and delete
- **Suppliers** – list, search, add, edit and delete (a supplier used in purchases cannot be deleted)
- **Purchases** – invoice list with date / supplier filters, and a multi-item purchase form with subtotal, discount and total
- **Sales** – invoice list with date / payment-method filters, and a multi-item sale form with stock checks
- **Low Stock** – medicines at or below their minimum level (Critical / Low)
- **Expiry Tracking** – days left until expiry, with *Valid / Expiring Soon / Expired* statuses
- **Reports** – KPI cards, monthly sales vs purchases bar chart, top-selling medicines, sales by category and a sales summary table
- **Success screens** after adding a medicine, supplier, purchase or sale
- **Form validation** (required fields, past expiry dates, duplicate barcodes / phone numbers, insufficient stock, invalid quantity)

---

## 🔐 Demo Login

| Field    | Value      |
|----------|------------|
| Username | `admin`    |
| Password | `admin123` |

---

## 🚀 Getting Started

No installation is required.

**Option 1 – Open directly**

Double-click `index.html` in your browser.

**Option 2 – Run a local server** (recommended)

```bash
# Python
python -m http.server 8000

# or Node.js
npx serve .
```

Then open <http://localhost:8000>.

> An internet connection is needed the first time to load the fonts and icons from Google Fonts.

---

## 📁 Project Structure

```
pharmacy-site/
├── index.html                  # App entry point
├── styles.css                  # All styles
├── refinement.css              # (kept for compatibility, intentionally minimal)
├── app.js                      # Data, routing, pages and logic
├── logo-sidebar.png            # Sidebar logo (with text)
├── logo-login.png              # Login page logo
├── login-panel.png             # Login page left panel
└── login-panel-inventory.png   # Alternative login panel (not used by default)
```

---

## 🧠 How It Works

- **Single-page app** – every screen is rendered by a JavaScript function into the `#app` container.
- **Hash routing** – the page is chosen from `location.hash` (for example `#medicines`, `#medicine-form/new`, `#sale-done`).
- **In-memory data** – medicines, suppliers, purchases, sales, low-stock and expiry records are plain arrays in `app.js`.
- **Reusable helpers** – small functions build tables, form fields, page headers, pagers and validation messages.
- **Reference date** – expiry checks use the `TODAY` constant at the top of `app.js` (`2025-04-27`) so the demo matches the documentation screens. Change it to `new Date().toISOString().slice(0, 10)` to use the real date.

---

## 🛠️ Tech Stack

- HTML5
- CSS3 (Grid, Flexbox, custom properties, responsive layout)
- JavaScript (ES6+)
- [Google Fonts](https://fonts.google.com/) – Source Sans 3 and Outfit
- [Material Symbols](https://fonts.google.com/icons) – icons

---

## 🔧 Possible Next Steps

- Connect to a real back end / database (REST API or Firebase)
- Persist data (localStorage or a server)
- Real pagination for long lists
- User roles and real authentication
- Printable invoices and exportable reports

---

## 👤 Author

**Your Name** – [GitHub](https://github.com/your-username)

## 📄 License

This project is licensed under the MIT License – feel free to use and modify it.
