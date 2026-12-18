# Linkora — Katalog Perangkat Jaringan

Linkora adalah project mini portfolio berupa katalog produk perangkat jaringan yang dibuat untuk memudahkan pelanggan mencari produk, melihat informasi harga dan stok, serta melakukan pemesanan melalui WhatsApp.

## Latar Belakang

Pengiriman katalog produk satu per satu melalui WhatsApp dapat menyulitkan pelanggan dalam mencari produk. Selain itu, admin harus menjawab pertanyaan berulang mengenai informasi dan ketersediaan produk.

Linkora dibuat sebagai solusi berupa katalog produk yang lebih terstruktur dan mudah digunakan.

## Fitur

- Menampilkan katalog produk dari REST API.
- Pencarian produk berdasarkan nama.
- Filter produk berdasarkan kategori.
- Menampilkan harga, deskripsi, dan stok produk.
- Tombol pemesanan melalui WhatsApp.
- Nama produk otomatis dimasukkan ke pesan pemesanan.
- Menampilkan produk habis stok dengan tombol pemesanan nonaktif.
- Loading, error, dan empty state pada katalog.

## Teknologi

**Frontend**

- HTML
- CSS
- React melalui CDN
- JavaScript

**Backend**

- Node.js
- Express.js
- REST API
- Prisma ORM

**Database**

- PostgreSQL melalui Supabase

## Struktur Project

```text
Linkora/
├── assets/
├── css/
├── js/
├── backend/
│   ├── prisma/
│   │   ├── migrations/
│   │   ├── schema.prisma
│   │   └── seed.js
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middlewares/
│       ├── routes/
│       ├── services/
│       └── app.js
├── index.html
└── README.md
```

## Menjalankan Project

### 1. Backend

Masuk ke folder backend:

```bash
cd backend
```

Install dependensi:

```bash
npm install
```

Buat file `.env` dan isi `DATABASE_URL` menggunakan connection string PostgreSQL milik sendiri.

Generate Prisma Client:

```bash
npm run db:generate
```

Jalankan backend:

```bash
npm run dev
```

Backend berjalan di:

```text
http://localhost:5000
```

### 2. Frontend

Buka folder utama Linkora melalui VS Code, kemudian jalankan `index.html` menggunakan Live Server.

## Endpoint API

| Method | Endpoint                        | Keterangan               |
| ------ | ------------------------------- | ------------------------ |
| GET    | `/api/health`                   | Memeriksa status API     |
| GET    | `/api/products`                 | Mengambil seluruh produk |
| GET    | `/api/products?search=router`   | Mencari produk           |
| GET    | `/api/products?category=Switch` | Filter kategori          |
| GET    | `/api/products/categories`      | Mengambil kategori       |
| GET    | `/api/products/:id`             | Mengambil detail produk  |

## Keputusan Bisnis

Produk yang stoknya habis tetap ditampilkan dalam katalog, tetapi tombol pemesanannya dinonaktifkan. Keputusan ini membantu pelanggan mengetahui produk yang tersedia maupun yang sedang habis tanpa melakukan pemesanan yang belum bisa dipenuhi.

## Catatan

Project ini dibuat sebagai bagian dari Mini Portfolio Project Dibimbing Digital Skill Fair 56.0.

Database membutuhkan konfigurasi koneksi pribadi melalui file `.env`. Jangan membagikan file tersebut karena berisi kredensial database.
