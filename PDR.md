# Product Design Requirements (PDR)
## Simple Personal Finance Web Application

**Version:** 1.0  
**Date:** 2026-04-18  
**Status:** Draft

---

## 1. Overview

A lightweight, browser-based personal finance tracker that lets users log income and expenses, view their transaction history, and see a simple balance summary — with no login, no backend, and no installation required.

---

## 2. Goals

- Allow a user to record daily financial transactions quickly
- Provide an at-a-glance view of income, expenses, and net balance
- Keep all data local to the user's browser (privacy-first, no server)
- Be usable on desktop and mobile browsers

---

## 3. Non-Goals (Explicitly Out of Scope)

- User authentication or multi-user support
- Cloud sync or server-side storage
- Charts, graphs, or analytics
- Budget goals or spending limits
- Recurring / scheduled transactions
- Multi-currency support
- Data export (CSV, PDF, etc.)
- Dark mode / theme switching

---

## 4. User Stories

| # | As a user, I want to... | So that... |
|---|-------------------------|------------|
| 1 | Add a new transaction (income or expense) | I can track my money in and out |
| 2 | Select a category for each transaction | I know what I'm spending on |
| 3 | Add a date and optional note to a transaction | I have context for each entry |
| 4 | See all my transactions in a list | I can review my history |
| 5 | See my total income, total expenses, and balance | I know my financial standing at a glance |
| 6 | Delete a transaction | I can correct mistakes |

---

## 5. Functional Requirements

### 5.1 Transaction Form
- Fields: **Type** (Income / Expense), **Amount** (positive number), **Category** (dropdown), **Date** (defaults to today), **Note** (optional, free text)
- Validation: Amount must be a positive number; Type, Category, and Date are required
- Submit adds the transaction to the list immediately

### 5.2 Categories
Fixed list (no custom categories in v1):

| Income | Expense |
|--------|---------|
| Salary | Food |
| Other Income | Transport |
| | Bills |
| | Shopping |
| | Health |
| | Other |

### 5.3 Transaction List
- Displays all transactions, newest first
- Each row shows: Date, Type badge (Income/Expense), Category, Note (if any), Amount
- Each row has a Delete button with a confirmation prompt
- Empty state message when no transactions exist

### 5.4 Dashboard Summary
- Three summary cards at the top:
  - **Total Income** (sum of all income entries)
  - **Total Expenses** (sum of all expense entries)
  - **Balance** (Income − Expenses; red if negative, green if positive)
- Updates instantly when transactions are added or deleted

### 5.5 Data Persistence
- All data stored in **localStorage** under a single key
- Data persists across page refreshes and browser sessions
- No server calls; fully offline

---

## 6. Non-Functional Requirements

| Requirement | Target |
|-------------|--------|
| Performance | Instant UI updates; no loading states needed |
| Compatibility | Latest versions of Chrome, Firefox, Safari, Edge |
| Responsiveness | Usable on mobile (375px+) and desktop |
| Accessibility | Semantic HTML, labeled form inputs |
| Bundle size | Single `index.html` + `style.css` + `app.js` (no frameworks) |

---

## 7. Technical Design

### Stack
- **HTML5** — structure
- **CSS3** — styling (no frameworks, custom properties for theming)
- **Vanilla JavaScript (ES6+)** — logic and localStorage interaction

### File Structure
```
personal-finance-app/
├── index.html
├── style.css
└── app.js
```

### Data Model
Each transaction stored as a JSON object:
```json
{
  "id": "uuid-v4",
  "type": "income | expense",
  "amount": 150.00,
  "category": "Salary",
  "date": "2026-04-18",
  "note": "April paycheck"
}
```
Stored in localStorage as a JSON array under key `pf_transactions`.

---

## 8. UI Layout (Wireframe Description)

```
┌─────────────────────────────────────┐
│         Personal Finance            │
├──────────┬──────────┬───────────────┤
│  Income  │ Expenses │    Balance    │
│  $3,200  │  $1,450  │   $1,750 ✓   │
├─────────────────────────────────────┤
│  + Add Transaction                  │
│  [Type▼] [Amount] [Category▼]       │
│  [Date]  [Note (optional)]          │
│                      [Add]          │
├─────────────────────────────────────┤
│  Transactions                       │
│  Apr 18 | INCOME  | Salary  | $3200 │
│  Apr 15 | EXPENSE | Food    | $45   │
│  Apr 14 | EXPENSE | Bills   | $120  │
└─────────────────────────────────────┘
```

---

## 9. Decisions

| # | Question | Decision |
|---|----------|----------|
| 1 | Should transactions be editable, or delete-and-re-add? | **Delete and re-add** — no inline editing |
| 2 | Should there be a month filter on the transaction list? | **Show all** — no filter in v1 |
| 3 | Color theme preference? | **Clean, natural** — off-white background, earthy/neutral tones, green for income, red for expenses |

---

## 10. Acceptance Criteria

- [ ] User can add an income transaction and see balance update
- [ ] User can add an expense transaction and see balance update
- [ ] User can delete a transaction; balance recalculates
- [ ] Data persists after page refresh
- [ ] Form rejects submission if Amount is missing or invalid
- [ ] Page is usable on a 375px-wide mobile screen
