# Departmental Petty Cash & Expense Liquidation System

A web-based system that lets a department issue petty cash advances, record the expenses
(liquidations) that account for each advance, and track the remaining balance and status of every
advance until it is reconciled. All data is stored in a relational database and every
create / update / delete refreshes the tables immediately.

**Group 1 - Final Project**

## Members & Roles

| Name | Role | Main responsibility |
|---|---|---|
| Valeza, Reinwald Marone | **Group Leader** / Integrator | Repository owner, branch protection, PR reviews, final merge to `main` |
| Asis, Leinard C. | Frontend Developer & Documentation | Schema, seed data, DB connection and setup script |
| De Osio, Ella P. | QA & Documentation | REST API, validation rules, business logic (balance/status) |
| Maranan, Coilin Roden E. | QA & Product Owner | Login, dashboard, CRUD screens, search/filter UI |
| Santiago, Rosmel N. | Database Developer and Backend Developer | Automated tests, user manual, screenshots, project documentation |

> Roles are a suggested split; edit this table if your group divided the work differently.

## Features

- Login with session authentication (seeded administrator account)
- **Cash Advances** - create, view, search/filter, edit, delete; approve and reconcile workflow
- **Expense Liquidations** - record, view, search/filter, edit, delete expenses against an approved advance
- **Departments** and **Categories** - full CRUD with "in use" protection
- Automatic **remaining balance** and **status** (`Pending` -> `Approved` -> `Partially Liquidated` -> `Liquidated` -> `Reconciled`)
- Dashboard totals (issued, liquidated, outstanding) by status and department
- Server-side validation with field-level messages; friendly errors for duplicates, invalid IDs, DB connection failures and over-liquidation
- Tables re-render from the database after every mutation (no stale UI)

## System Architecture & Tech Stack

```
Browser (HTML/CSS/vanilla JS SPA)
        |  fetch() JSON over HTTP
Express.js REST API  (routes -> services -> validation)
        |  better-sqlite3 (SQL, transactions, FK constraints)
SQLite database file  (db/petty_cash.db)
```

| Layer | Technology |
|---|---|
| Frontend | HTML5, CSS3, vanilla JavaScript |
| Backend | Node.js 18+ (tested on 22), Express 4, express-session, bcryptjs |
| Database | SQLite 3 via better-sqlite3 (no separate DB server to install) |
| Testing | Node built-in test runner (`node:test`) |

### Folder structure

```
.
├── server.js                 # entry point
├── package.json
├── .env.example              # configuration template
├── db/
│   ├── schema.sql            # tables, constraints, indexes
│   ├── seed.sql              # sample departments, categories, advances
│   └── init.js               # creates DB, loads schema + seed + admin user
├── src/
│   ├── app.js  config.js  db.js  errors.js  validate.js  middleware.js
│   ├── routes/               # auth, advances, liquidations, lookups, dashboard
│   └── services/advanceService.js   # balance & status rules
├── public/                   # index.html, css/styles.css, js/app.js
├── tests/api.test.js         # integration tests
└── docs/                     # documentation + screenshots/
```

## Setup & Installation

**Prerequisites:** [Node.js](https://nodejs.org) 18 or newer and Git.

```bash
# 1. Clone
git clone <PUBLIC-REPO-URL>
cd Group1_FP_PettyCashLiquidationSystem

# 2. Install dependencies
npm install

# 3. Configure environment
cp .env.example .env          # Windows CMD: copy .env.example .env
# edit .env if you want a different port, DB path or admin password

# 4. Create the database (tables + sample data + admin account)
npm run db:init               # use `npm run db:reset` to wipe and rebuild

# 5. Run
npm start                     # then open http://localhost:3000
```

**Default login:** `admin` / `Admin@123` (change `ADMIN_PASSWORD` in `.env` *before* running `db:init`).

### Other commands

| Command | Purpose |
|---|---|
| `npm run dev` | Start with auto-restart on file changes |
| `npm run db:reset` | Delete and recreate the database with seed data |
| `npm test` | Run the automated API tests (uses a temporary database) |

### Troubleshooting

- **"Database connection error ... Schema missing"** - run `npm run db:init`.
- **Port already in use** - change `PORT` in `.env`.
- **`better-sqlite3` install fails** - use Node 18/20/22 LTS and re-run `npm install`.

## Business Rules (summary)

- Amounts must be positive (max 1,000,000.00); voucher numbers are unique; OR numbers are unique per advance.
- Expenses can only be recorded on `Approved`/`Partially Liquidated`/`Liquidated` advances, cannot be dated before the advance, and the total can never exceed the advance amount.
- An advance cannot be edited below what is already liquidated, and `Reconciled` advances are locked.
- An advance with liquidation entries cannot be deleted; departments/categories in use cannot be deleted.

## Documentation

See `docs/Group1_FP_PettyCashLiquidationSystem.docx` and `docs/GIT_WORKFLOW.md`.

## License

MIT - for academic use.
