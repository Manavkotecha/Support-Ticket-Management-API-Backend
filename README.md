# Support Ticket Management API

A backend REST API for a company helpdesk system built with **Node.js**, **Express**, and **Sequential ORM**.

---

## Tech Stack

- Node.js + Express
- Postgres + Sequential ORM
- JWT Authentication
- bcrypt Password Hashing

---

## Setup & Run

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

The `.env` file is already included with the following variables:

```
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

### 3. Seed the database (creates roles + default MANAGER account)

```bash
node seed.js
```

Default MANAGER credentials:

```
Email:    manager@gmail.com
Password: manager123
```

### 4. Start the server

```bash
# Development (with auto-restart)
npm run dev

# Production
npm start
```

Server runs on: `http://localhost:3000`

---

## API Endpoints

| Method | Endpoint                | Roles                                         |
| ------ | ----------------------- | --------------------------------------------- |
| POST   | `/auth/login`           | Public                                        |
| POST   | `/users`                | MANAGER                                       |
| GET    | `/users`                | MANAGER                                       |
| POST   | `/tickets`              | USER, MANAGER                                 |
| GET    | `/tickets`              | MANAGER (all), SUPPORT (assigned), USER (own) |
| PATCH  | `/tickets/:id/assign`   | MANAGER, SUPPORT                              |
| DELETE | `/tickets/:id`          | MANAGER                                       |
| POST   | `/tickets/:id/comments` | MANAGER, SUPPORT (assigned), USER (owner)     |
| GET    | `/tickets/:id/comments` | MANAGER, SUPPORT (assigned), USER (owner)     |
| PATCH  | `/comments/:id`         | MANAGER, comment author                       |
| DELETE | `/comments/:id`         | MANAGER, comment author                       |

---



Or import the file `Support Ticket Management API.postman_collection.json` directly into Postman.

---

## Testing Flow

1. `POST /auth/login` with manager credentials → copy the token
2. Set `Authorization: Bearer <token>` header on all subsequent requests
3. Use `POST /users` to create SUPPORT and USER accounts
4. Login with those accounts to get their tokens and test role-specific flows
