# Brownies API

**Brownies API** adalah project REST API pribadi untuk **aplikasi pemesanan kue**, yang dibangun menggunakan **NestJS**, **Prisma ORM**, **PostgreSQL**, dan **Swagger (OpenAPI)**.

## Tech Stack

- **Framework:** [NestJS v12](https://nestjs.com/) (TypeScript, ESM)
- **Database & ORM:** [PostgreSQL](https://www.postgresql.org/) + [Prisma ORM v6](https://www.prisma.io/) (multi-file schema)
- **Dokumentasi API:** Swagger / OpenAPI (`@nestjs/swagger`)
- **Testing:** [Vitest](https://vitest.dev/) + Supertest
- **Code Quality:** Oxlint & Prettier

## Struktur Folder

```text
brownies-api/
├── prisma/
│   ├── migrations/          # Riwayat migrasi database
│   └── schema/              # Multi-file Prisma schema
│       ├── schema.prisma    # Konfigurasi generator & datasource
│       ├── user.prisma      # Model User
│       └── product.prisma   # Model Product
├── src/
│   ├── prisma/              # Global PrismaModule & PrismaService
│   ├── users/               # Modul Users (controller, service, DTO)
│   ├── products/            # Modul Products (controller, service, DTO)
│   ├── app.module.ts        # Root module
│   └── main.ts              # Entry point & setup Swagger
└── test/                    # E2E tests
```

## Prasyarat

- **Node.js** v20+ (direkomendasikan v24)
- **PostgreSQL**

## Instalasi & Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Konfigurasi environment variable**

   Buat file `.env` di root project:

   ```env
   DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/brownies-db?schema=public"
   PORT=3000
   ```

3. **Jalankan migrasi database & generate Prisma Client**

   ```bash
   npx prisma migrate dev
   npx prisma generate
   ```

## Menjalankan Aplikasi

```bash
# Development (watch mode)
npm run start:dev

# Build production
npm run build

# Production
npm run start:prod
```

Secara default aplikasi berjalan di `http://localhost:3000`.

## Dokumentasi API (Swagger)

Saat server berjalan, dokumentasi interaktif Swagger dapat diakses di:

```text
http://localhost:3000/api
```

## Ringkasan Endpoint

### Users (`/users`)

| Method | Endpoint | Deskripsi |
| :--- | :--- | :--- |
| `POST` | `/users` | Membuat user baru |
| `GET` | `/users` | Mengambil daftar user |
| `GET` | `/users/:id` | Mengambil detail user berdasarkan ID (UUID) |
| `PATCH` | `/users/:id` | Memperbarui data user |
| `DELETE` | `/users/:id` | Menghapus user (*soft delete* via `deletedAt`) |

### Products (`/products`)

| Method | Endpoint | Deskripsi |
| :--- | :--- | :--- |
| `POST` | `/products` | Menambahkan produk baru |
| `GET` | `/products` | Mengambil daftar produk |
| `GET` | `/products/:id` | Mengambil detail produk berdasarkan ID |
| `PATCH` | `/products/:id` | Memperbarui data produk |
| `DELETE` | `/products/:id` | Menghapus produk |

## Skema Database

- **`users`**: `id` (UUID), `name`, `email`, `password`, `role` (default: `CUSTOMER`), `created_at`, `updated_at`, `deleted_at`
- **`products`**: `id` (UUID), `name`, `description`, `price`, `stock`, `imageUrl`, `created_at`, `updated_at`, `deleted_at`

## Script Berguna

```bash
# Unit test
npm run test

# Unit test (watch mode)
npm run test:watch

# E2E test
npm run test:e2e

# Test coverage
npm run test:cov

# Lint
npm run lint

# Format kode dengan Prettier
npm run format

# Buka Prisma Studio (GUI database)
npx prisma studio
```
