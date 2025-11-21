# SOLUSI: Database Belum Ada User

## Masalah
Backend menolak login dengan error: **"Invalid email or password"**

Ini berarti database belum di-setup atau belum ada user.

## Solusi

### 1. Setup Database & Seed User Demo

Buka terminal BARU (jangan terminal frontend), kemudian:

```bash
# Navigate ke folder backend
cd c:\Users\simon.aditia\Documents\Javascript\backup\bornfitV2\bornfit-backend

# Set execution policy
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass

# Run migration untuk create tables
node src/config/migrate.js

# Run seeder untuk insert demo users
node database/seed.js
```

### 2. Atau Buat User Manual Via PostgreSQL

Jika seeder error, bisa insert user manual:

```bash
# Login ke PostgreSQL
psql -U postgres -d bornfit_db

# Insert admin user
INSERT INTO users (full_name, email, password, phone, role, created_at, updated_at) 
VALUES (
  'Admin User',
  'admin@bornfit.com',
  '$2a$10$YourHashedPasswordHere',  -- Password: admin123 (harus di-hash dengan bcrypt)
  '081234567890',
  'admin',
  NOW(),
  NOW()
);
```

### 3. Quick Fix - Register User Baru

Alternatif tercepat: **Gunakan halaman Register** untuk buat user baru!

1. Di frontend, klik **"Daftar disini"**
2. Isi form register dengan data apapun
3. User baru akan langsung login

### 4. Check Apakah Database Sudah Ada

```bash
# Login ke PostgreSQL
psql -U postgres

# List databases
\l

# Connect ke bornfit_db
\c bornfit_db

# Check apakah table users ada
\dt

# Check apakah ada user
SELECT email, role FROM users;
```

## Setelah Seed Berhasil

Coba login lagi dengan:
- Email: `admin@bornfit.com`
- Password: `admin123`

---

## Error Yang Mungkin Muncul

### "Database bornfit_db does not exist"

```bash
psql -U postgres
CREATE DATABASE bornfit_db;
\q
```

### "Table users does not exist"

```bash
cd bornfit-backend
node src/config/migrate.js
```

### Seeder Error

Cek file `bornfit-backend/database/seed.js` dan pastikan format query benar.

---

## Cepat: Pakai Register

Cara paling mudah sekarang:
1. ✅ Klik "Daftar disini" di halaman login
2. ✅ Isi form register
3. ✅ User langsung dibuat dan auto-login
4. ✅ Role default = 'member'

Kalau butuh admin role, setelah register bisa update manual:
```sql
UPDATE users SET role = 'admin' WHERE email = 'your-email@example.com';
```
