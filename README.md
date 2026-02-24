# Support Ticket Management System — Backend API

A REST backend for a company helpdesk system using **Express.js**, **Sequelize ORM**, and **PostgreSQL**.

## Features

- **JWT Authentication** with bcrypt password hashing
- **Role-Based Access Control** (MANAGER, SUPPORT, USER)
- **Ticket Lifecycle** — OPEN → IN_PROGRESS → RESOLVED → CLOSED with status logging
- **Input Validation** using express-validator
- **Swagger UI** documentation at `/docs`
- **Database Seeding** — auto-creates roles and a default admin user on first run

## Prerequisites

- **Node.js** ≥ 18
- **PostgreSQL** ≥ 14 running locally
- A database named `ticket_management` created in PostgreSQL

```sql
CREATE DATABASE ticket_management;
```

## Setup

1. **Clone & install**
   ```bash
   npm install
   ```

2. **Configure environment** — edit `.env` with your PostgreSQL credentials:
   ```env
   PORT=3000
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=ticket_management
   DB_USER=postgres
   DB_PASSWORD=postgres
   JWT_SECRET=super_secret_key_change_in_production
   JWT_EXPIRES_IN=24h
   ```

3. **Start the server**
   ```bash
   npm run dev
   ```

   On first run, the server will:
   - Sync all database tables
   - Seed roles (MANAGER, SUPPORT, USER)
   - Create a default MANAGER user

## Default Admin Credentials

| Email               | Password  |
|---------------------|-----------|
| admin@example.com   | admin123  |

## API Endpoints

| Endpoint                    | Method | Roles                              |
|-----------------------------|--------|-------------------------------------|
| `/auth/login`               | POST   | Public                              |
| `/users`                    | POST   | MANAGER                             |
| `/users`                    | GET    | MANAGER                             |
| `/tickets`                  | POST   | USER, MANAGER                       |
| `/tickets`                  | GET    | ALL (filtered by role)              |
| `/tickets/:id/assign`       | PATCH  | MANAGER, SUPPORT                    |
| `/tickets/:id/status`       | PATCH  | MANAGER, SUPPORT                    |
| `/tickets/:id`              | DELETE | MANAGER                             |
| `/tickets/:id/comments`     | POST   | MANAGER; SUPPORT if assigned; USER if owner |
| `/tickets/:id/comments`     | GET    | MANAGER; SUPPORT if assigned; USER if owner |
| `/comments/:id`             | PATCH  | MANAGER or comment author           |
| `/comments/:id`             | DELETE | MANAGER or comment author           |

## Quick Test Flow

```bash
# 1. Login as admin
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"admin123"}'

# 2. Create a USER (use the token from step 1)
curl -X POST http://localhost:3000/users \
  -H "Authorization: Bearer <TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@test.com","password":"pass123","role":"USER"}'

# 3. Login as the new user, create a ticket, etc.
```

## Swagger Documentation

Open [http://localhost:3000/docs](http://localhost:3000/docs) in your browser after starting the server.

## Project Structure

```
├── server.js                  # Entry point
├── .env                       # Environment variables
├── package.json
└── src/
    ├── app.js                 # Express app configuration
    ├── swagger.js             # OpenAPI / Swagger config
    ├── config/
    │   └── database.js        # Sequelize instance
    ├── controllers/
    │   ├── auth.controller.js
    │   ├── user.controller.js
    │   ├── ticket.controller.js
    │   └── comment.controller.js
    ├── middlewares/
    │   ├── auth.js            # JWT verification
    │   ├── role.js            # RBAC enforcement
    │   └── validate.js        # express-validator handler
    ├── models/
    │   ├── index.js           # Associations hub
    │   ├── Role.js
    │   ├── User.js
    │   ├── Ticket.js
    │   ├── TicketComment.js
    │   └── TicketStatusLog.js
    ├── routes/
    │   ├── auth.routes.js
    │   ├── user.routes.js
    │   ├── ticket.routes.js
    │   └── comment.routes.js
    └── utils/
        └── seed.js            # Database seeder
```
