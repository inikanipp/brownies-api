# Brownies API

**Brownies API** is a personal REST API project for a **cake ordering application**, built with **NestJS**, **Prisma ORM**, **PostgreSQL**, and **Swagger (OpenAPI)**.

## Tech Stack

- **Framework:** [NestJS v12](https://nestjs.com/) (TypeScript, ESM)
- **Database & ORM:** [PostgreSQL](https://www.postgresql.org/) + [Prisma ORM v6](https://www.prisma.io/) (multi-file schema)
- **API Documentation:** Swagger / OpenAPI (`@nestjs/swagger`)
- **Testing:** [Vitest](https://vitest.dev/) + Supertest
- **Code Quality:** Oxlint & Prettier

## Project Structure

```text
brownies-api/
├── prisma/
│   ├── migrations/          # Database migration history
│   └── schema/              # Multi-file Prisma schema
│       ├── schema.prisma    # Generator & datasource configuration
│       ├── user.prisma      # User model
│       └── product.prisma   # Product model
├── src/
│   ├── prisma/              # Global PrismaModule & PrismaService
│   ├── users/               # Users module (controller, service, DTOs)
│   ├── products/            # Products module (controller, service, DTOs)
│   ├── app.module.ts        # Root module
│   └── main.ts              # Application entry point & Swagger setup
└── test/                    # E2E tests
```

## Prerequisites

- **Node.js** v20+ (v24 recommended)
- **PostgreSQL**

## Installation & Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment variables**

   Create a `.env` file in the project root:

   ```env
   DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/brownies-db?schema=public"
   PORT=3000
   ```

3. **Run database migrations & generate Prisma Client**

   ```bash
   npx prisma migrate dev
   npx prisma generate
   ```

## Running the Application

```bash
# Development (watch mode)
npm run start:dev

# Production build
npm run build

# Production
npm run start:prod
```

By default, the server runs on `http://localhost:3000`.

## API Documentation (Swagger)

Once the server is running, interactive Swagger documentation is available at:

```text
http://localhost:3000/api
```

## Endpoints Overview

### Users (`/users`)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/users` | Create a new user |
| `GET` | `/users` | Get all users |
| `GET` | `/users/:id` | Get a user by ID (UUID) |
| `PATCH` | `/users/:id` | Update a user |
| `DELETE` | `/users/:id` | Delete a user (*soft delete* via `deletedAt`) |

### Products (`/products`)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/products` | Create a new product |
| `GET` | `/products` | Get all products |
| `GET` | `/products/:id` | Get a product by ID |
| `PATCH` | `/products/:id` | Update a product |
| `DELETE` | `/products/:id` | Delete a product |

## Database Schema

- **`users`**: `id` (UUID), `name`, `email`, `password`, `role` (default: `CUSTOMER`), `created_at`, `updated_at`, `deleted_at`
- **`products`**: `id` (UUID), `name`, `description`, `price`, `stock`, `imageUrl`, `created_at`, `updated_at`, `deleted_at`

## Useful Scripts

```bash
# Unit tests
npm run test

# Unit tests (watch mode)
npm run test:watch

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov

# Lint
npm run lint

# Format code with Prettier
npm run format

# Open Prisma Studio (database GUI)
npx prisma studio
```
