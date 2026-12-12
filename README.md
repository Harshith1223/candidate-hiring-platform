# Candidate Hiring Platform

A web portal for academic recruitment. Candidates sign up and fill in a nine-step application, and admins review every applicant from one dashboard.

**Stack:** React 19, TypeScript, Vite, Tailwind CSS 4 · FastAPI, SQLAlchemy, SQLite · JWT authentication

## Features

- **Accounts:** signup and login with bcrypt-hashed passwords and JWT tokens
- **Nine-step application form:** post applied for, personal details, contact details, education, research, work experience, publications, academic contributions and references
- **Saved progress:** candidates can come back and edit their application, which gets an ID such as `APP-C2939889`
- **Admin dashboard:** search users by email and open any candidate's application
- **Role checks:** admin endpoints reject anyone who isn't an admin

## Run it locally

You need Python 3.10+ and Node.js 18+.

```bash
npm install
npm run dev
```

`npm run dev` installs the Python packages, then starts the API on port 8000 and the website on port 3000. Open http://localhost:3000. A virtual environment is recommended.

### Login signing key

Set `JWT_SECRET_KEY` to a long random value in your shell before starting. Without it, the server makes a new key each time it starts, which logs everyone out.

### Create an admin

Every new account is a candidate. Sign up first, then change the role in the database:

```bash
python -c "import sqlite3; db = sqlite3.connect('candidate_hiring.db'); db.execute('UPDATE users SET role=? WHERE email=?', ('admin', 'you@example.com')); db.commit()"
```

## API

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/signup` | Public |
| POST | `/api/auth/login` | Public |
| GET | `/api/me` | Logged in |
| GET, POST | `/api/candidate/details` | Logged in |
| GET | `/api/admin/users` | Admin |
| GET | `/api/admin/candidate-details/{user_id}` | Admin |

FastAPI also serves interactive docs at http://localhost:8000/docs.

## Project structure

```
backend/    FastAPI app: routes, models, schemas, auth
frontend/   React app: auth, application form, dashboards
```

## Known gaps

- The admin **System Stats** page calls `/api/stats`, which the backend doesn't have yet, so it shows no data.
- CORS allows every origin. Restrict it before deploying.
- There are no automated tests yet.
