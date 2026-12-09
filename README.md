# Bulk Email Sender Pro

<p align="center">
  <img src="bulk-email-sender-v2/frontend/public/logo.png" alt="Bulk Email Sender Pro logo" width="100" />
</p>

<h3 align="center">A unified workspace for permission-based email campaigns</h3>

<p align="center">
  <img src="https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white" alt="React 18" />
  <img src="https://img.shields.io/badge/FastAPI-0.110-009688?logo=fastapi&logoColor=white" alt="FastAPI" />
  <img src="https://img.shields.io/badge/Python-3.11-3776AB?logo=python&logoColor=white" alt="Python" />
  <img src="https://img.shields.io/badge/PostgreSQL-Database-4169E1?logo=postgresql&logoColor=white" alt="PostgreSQL" />
  <img src="https://img.shields.io/badge/AWS-SES-FF9900?logo=amazonaws" alt="Amazon SES" />
</p>

<p align="center">
  <a href="https://mail.ankurrai.in"><strong>Open application</strong></a> ·
  <a href="https://bulk-email-sender-v2-0.onrender.com/docs">API documentation</a> ·
  <a href="https://bulk-email-sender-v2-0.onrender.com/api/health">API health</a> ·
  <a href="https://github.com/Ankur-akr/bulk-email-sender-v2.0/issues">Report an issue</a>
</p>

## Overview

Bulk Email Sender Pro is a full-stack web application for organizing authorized email communications, including institutional announcements, internal updates and opt-in newsletters. It combines a React interface, FastAPI backend, PostgreSQL persistence and Amazon Simple Email Service (SES).

The project demonstrates authentication, CSV processing, asynchronous application workflows, relational data modeling and cloud deployment. The repository name and frontend package use version 2.0, while the current backend identifies itself as API version 3.0.0.

![Application dashboard](Screenshots/Dashboard.png)

## Contents

- [Features](#features)
- [System architecture](#system-architecture)
- [Application workflow](#application-workflow)
- [Technology stack](#technology-stack)
- [Project structure](#project-structure)
- [Local development](#local-development)
- [Configuration reference](#configuration-reference)
- [API overview](#api-overview)
- [Data model](#data-model)
- [Screenshots](#screenshots)
- [Deployment overview](#deployment-overview)
- [Security and responsible use](#security-and-responsible-use)
- [Known limitations and roadmap](#known-limitations-and-roadmap)
- [Author and license](#author-and-license)

## Features

| Module | Implemented functionality |
| --- | --- |
| Authentication | Google sign-in, application JWT sessions and an optional administrator fallback login. |
| Dashboard | Campaign history and aggregate statistics. |
| Contact import | CSV parsing, required-column checks, email-format validation and duplicate detection. |
| Campaign editor | Subject and message composition, plain-text and HTML content, and contact-field placeholders. |
| Campaign tracking | Pending, sending, completed and failed campaign states; progress and result views. |
| Reporting | CSV reports of sent and failed results generated from PostgreSQL. |
| Settings | User-specific preferences. |
| Persistence | Campaign records and individual results stored in PostgreSQL and scoped to the authenticated user. |
| Interface | React Router navigation, notifications and application-level error recovery. |

**Important:** a result marked as sent indicates that the sending service accepted the request; it is not proof that the recipient received, opened or read the message.

## System architecture

The frontend communicates with a FastAPI REST service. Authentication uses Google and application-issued JWTs. The backend maintains campaign records and reports in PostgreSQL and delegates email transport to Amazon SES.

![Architecture illustration](Screenshots/Architecture.png)

```mermaid
flowchart LR
    U[Authorized user] --> FE[React and Vite frontend]
    FE --> API[FastAPI REST backend]
    FE <-->|Sign-in| G[Google OAuth]
    API --> AUTH[JWT authentication]
    AUTH --> DB[(PostgreSQL)]
    API --> DB
    API --> TASK[In-process background task]
    TASK --> SES[Amazon SES]
    TASK --> DB
    DB --> R[CSV reporting]
    R --> API
```

## Application workflow

```mermaid
flowchart TD
    A[Sign in] --> B[Dashboard]
    B --> C[Prepare authorized recipient list and message]
    C --> D[Validate input and review]
    D --> E[Campaign record]
    E --> F[Background processing]
    F --> G[Persist result records]
    G --> H[Review campaign status and reports]
```

Campaign execution uses FastAPI background tasks within the application process. Progress is tracked in memory while processing, and the database stores result records for later retrieval. This is not a durable distributed task queue.

## Technology stack

| Layer | Technology |
| --- | --- |
| Frontend | React 18, Vite 5, React Router 6, Tailwind CSS 3 |
| Frontend utilities | Axios, React Dropzone, React Toastify |
| Backend | Python 3.11.9, FastAPI 0.110, Uvicorn, Pydantic |
| Database | PostgreSQL, SQLAlchemy 2, Psycopg 3 |
| File processing | Pandas, python-multipart |
| Authentication | Google OAuth, python-jose JWT |
| Email transport | Amazon SES, Boto3 |
| Hosting configuration | Vercel frontend, Render backend, external PostgreSQL |

## Project structure

The application source is nested under **bulk-email-sender-v2/**, rather than directly at the repository root.

```text
bulk-email-sender-v2.0/
├── README.md
├── Screenshots/
│   ├── Architecture.png
│   ├── Dashboard.png
│   └── ...
└── bulk-email-sender-v2/
    ├── backend/
    │   ├── app.py              # FastAPI entry point
    │   ├── auth_utils.py       # JWT utilities
    │   ├── database.py         # Models and persistence
    │   ├── routes/             # API route modules
    │   │   ├── auth.py
    │   │   ├── campaigns.py
    │   │   ├── contacts.py
    │   │   ├── emails.py
    │   │   ├── reports.py
    │   │   └── settings.py
    │   ├── services/
    │   │   ├── email_service.py
    │   │   └── report_service.py
    │   ├── .env.example
    │   ├── .python-version
    │   ├── requirements.txt
    │   └── render.yaml
    └── frontend/
        ├── public/
        ├── src/
        │   ├── components/
        │   ├── hooks/
        │   ├── pages/
        │   ├── services/
        │   ├── utils/
        │   ├── App.jsx
        │   └── main.jsx
        ├── .env.example
        ├── package.json
        ├── vite.config.js
        └── vercel.json
```

## Local development

### Prerequisites

- Git, Python 3.11 and a supported Node.js LTS release.
- npm and a development PostgreSQL database.
- A Google OAuth client for authentication testing.

Use a development database and test accounts. Keep real email transport disabled or isolated during development; do not test against actual recipient lists.

```bash
git clone https://github.com/Ankur-akr/bulk-email-sender-v2.0.git
cd bulk-email-sender-v2.0/bulk-email-sender-v2
```

### Backend development

From the application directory:

```bash
cd backend
python -m venv .venv
```

Activate the environment on macOS/Linux:

```bash
source .venv/bin/activate
```

Or Windows PowerShell:

```powershell
.venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
python -m pip install -r requirements.txt
```

The backend configuration template is located at [backend/.env.example](bulk-email-sender-v2/backend/.env.example). Use a separate development database and fresh secrets. The included template contains an illustrative administrator password; never use it in a real environment.

### Frontend development

In another terminal, enter the nested frontend directory:

```bash
cd bulk-email-sender-v2/frontend
npm ci
npm run dev
```

Vite is configured for port **3000**, with a local API proxy targeting port **8000**. The available frontend build check is:

```bash
npm run build
```

The project does not currently include a dedicated automated test suite. Local smoke tests should use synthetic data and avoid sending real emails.

## Configuration reference

The repository contains separate environment templates for the [backend](bulk-email-sender-v2/backend/.env.example) and [frontend](bulk-email-sender-v2/frontend/.env.example).

| Variable | Layer | Purpose |
| --- | --- | --- |
| DATABASE_URL | Backend | PostgreSQL connection string. |
| JWT_SECRET_KEY | Backend | Private signing secret for application sessions. |
| JWT_EXPIRE_HOURS | Backend | JWT expiration setting. |
| GOOGLE_CLIENT_ID | Backend | Google OAuth application identifier. |
| FRONTEND_URL | Backend | Explicit comma-separated CORS origins. |
| ADMIN_USERNAME / ADMIN_PASSWORD | Backend | Optional fallback login; leave password unset to disable. |
| ALLOWED_DOMAINS | Backend | Optional Google account domain restriction. |
| AWS credential and sender settings | Backend | External email service configuration; keep private and restrict access. |
| VITE_API_URL | Frontend | REST API base URL, including the /api prefix. |
| VITE_GOOGLE_CLIENT_ID | Frontend | Public Google OAuth client identifier. |

Do not put JWT signing secrets, database credentials or AWS credentials in frontend environment variables or commit them to Git.

## API overview

FastAPI exposes OpenAPI documentation through its built-in documentation interface. The following groups describe the API at a module level; protected resources require authentication.

| Route group | Responsibility |
| --- | --- |
| /api/auth | Sign-in and account identity |
| /api/campaigns | Campaign history, dashboard statistics and results |
| /api/contacts | CSV validation |
| /api/emails | Campaign processing and status |
| /api/reports | Campaign report retrieval |
| /api/settings | User preferences |
| GET /api/health | Application liveness |
| GET /api/health/db | PostgreSQL connectivity |

The health endpoint reports backend version 3.0.0. Database health reports a service-unavailable response when PostgreSQL cannot be reached. A successful liveness response does not prove that all dependencies are working.

## Data model

```mermaid
erDiagram
    USERS ||--o{ CAMPAIGNS : owns
    USERS ||--o{ RESULTS : owns
    USERS ||--o| SETTINGS : configures
    CAMPAIGNS ||--o{ RESULTS : contains
```

The data model is based on SQLAlchemy models in [database.py](bulk-email-sender-v2/backend/database.py). Contacts are stored as part of campaign data; CSV upload itself validates and returns contact records rather than creating a standalone address book.

User ownership is checked at the application layer using the JWT subject. This should not be confused with database-enforced row-level security.

## Screenshots

Existing repository screenshots illustrate the interface; they may not reflect every recent UI change.

<details open>
<summary><strong>Login and dashboard</strong></summary>

![Login screen](Screenshots/Login%20Page.png)

![Dashboard](Screenshots/Dashboard.png)

</details>

<details>
<summary><strong>Campaign and contact views</strong></summary>

![Campaign page](Screenshots/Campaign%20Page.png)

![CSV upload](Screenshots/UploadCSV.png)

</details>

<details>
<summary><strong>Reporting and settings</strong></summary>

![Reports](Screenshots/Reports.png)

![Settings](Screenshots/Settings.png)

</details>

## Deployment overview

The repository contains hosting configuration for a Vercel frontend and Render Python service. PostgreSQL is provisioned separately; the included Render blueprint does not create a database.

| Component | Repository configuration |
| --- | --- |
| Frontend | [vercel.json](bulk-email-sender-v2/frontend/vercel.json) |
| Backend | [render.yaml](bulk-email-sender-v2/backend/render.yaml) |
| Database | External PostgreSQL via DATABASE_URL |
| Runtime | Python 3.11.9 |

The database uses Psycopg 3 with prepared statements disabled for compatibility with transaction-pooling configurations such as PgBouncer. Tables are initialized at application startup. Use backups and a separate staging database before changing production database configuration.

The existing README supplied the following deployment addresses:

- Frontend: https://mail.ankurrai.in
- Backend: https://bulk-email-sender-v2-0.onrender.com
- Database health: https://bulk-email-sender-v2-0.onrender.com/api/health/db

These addresses are retained as project references, not a guarantee of current uptime.

## Security and responsible use

This project is intended for legitimate, permission-based communications. Only contact recipients who have authorized the communication, honor opt-outs, protect personal data and comply with applicable provider policies and laws. Do not use the application for unsolicited mass messaging, impersonation or deceptive content.

Existing controls include JWT-protected routes, campaign ownership checks and explicit CORS origins. Additional hardening is needed before unrestricted public production use:

- Enforce recipient consent and suppression lists at the backend.
- Restrict access to authorized operators and implement abuse monitoring.
- Remove JWTs from report-download query strings; use authenticated headers instead.
- Review the publicly mounted static reports directory and restrict it if sensitive files are present.
- Use a strong unique JWT secret, least-privilege credentials and secure credential storage.
- Establish data retention and deletion policies for recipient information.
- Review imported CSV data and spreadsheet export handling for unsafe values.

## Known limitations and roadmap

| Area | Current limitation or proposed improvement |
| --- | --- |
| Background processing | In-process tasks are not durable across restarts. |
| Progress state | Live progress is held in memory; multi-instance consistency is not guaranteed. |
| Delivery reporting | Send acceptance and failures are recorded, not confirmed inbox delivery. |
| Consent management | Add explicit opt-in verification, unsubscribe handling and suppression enforcement. |
| Security | Add stronger operational access controls, security tests and audit logs. |
| Testing | Add automated frontend and backend tests using mock transport and synthetic recipients. |
| Documentation | Keep screenshots, environment examples and API descriptions synchronized with implementation. |
| Operations | Add observability, database migrations and backup/restore testing. |

## Contributing

Bug reports and documentation improvements are welcome through [GitHub Issues](https://github.com/Ankur-akr/bulk-email-sender-v2.0/issues). For code contributions, create a focused branch, describe the change, and include verification using synthetic test data. Never include credentials or real recipient data in issues or pull requests.

## Author and license

**Ankur Kumar Rai** — Computer Science Engineering student and full-stack developer.

[GitHub](https://github.com/Ankur-akr) · [LinkedIn](https://www.linkedin.com/in/ankur-akr)

The previous README identifies this project as MIT licensed, but no standalone LICENSE file is currently present in the repository. Add the intended license text to clarify redistribution terms.

---

<p align="center"><strong>Built to demonstrate full-stack email workflow management, with responsible communication at its core.</strong></p>
