# Troubleshooting Login Issue

## Masalah: Login Stuck / Tidak Berhasil

### Kemungkinan Penyebab & Solusi:

#### 1. **Backend Belum Running** (Paling Umum ❗)

Backend harus running di `http://localhost:3000` agar frontend bisa connect.

**Cek Backend:**
```bash
# Buka terminal baru
cd c:\Users\simon.aditia\Documents\Javascript\backup\bornfitV2\bornfit-backend

# Install dependencies (jika belum)
npm install

# Setup database (jika belum)
# 1. Create database PostgreSQL: bornfit_db
# 2. Run migration
node src/config/migrate.js

# Start backend server
npm start
```

Backend seharusnya running di: `http://localhost:3000`

#### 2. **CORS Issue**

Jika backend running tapi tetap error, cek CORS config di backend:

**File: `bornfit-backend/server.js`**
```javascript
const cors = require('cors');

app.use(cors({
  origin: 'http://localhost:5174', // atau 5173
  credentials: true
}));
```

#### 3. **Port Salah**

Frontend running di port 5174, pastikan Vite proxy config benar:

**File: `vite.config.js`** (sudah benar ✅)
```javascript
server: {
  proxy: {
    '/api': {
      target: 'http://localhost:3000',
      changeOrigin: true,
    }
  }
}
```

#### 4. **Database Belum Di-Setup**

Backend butuh PostgreSQL database:

```bash
# Login ke PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE bornfit_db;

# Exit
\q

# Run migration
cd bornfit-backend
node src/config/migrate.js

# Run seeder (untuk demo data)
node database/seed.js
```

### Debug Steps:

1. **Buka Browser Console** (F12)
   - Lihat error message di Console tab
   - Lihat Network tab untuk request/response

2. **Check Backend Status**
   ```bash
   curl http://localhost:3000/api/auth/login
   # Atau buka di browser: http://localhost:3000
   ```

3. **Check Frontend Console**
   - Seharusnya ada log: 🔐 Attempting login...
   - Lihat response atau error message

### Quick Test (Tanpa Backend):

Jika mau test frontend dulu tanpa backend, bisa pakai mock:

**File: `src/services/api.js`** - Tambah di atas:
```javascript
// TEMPORARY: Mock untuk testing
const MOCK_MODE = false; // Set true untuk testing

if (MOCK_MODE) {
  // Mock login response
  api.interceptors.request.use((config) => {
    if (config.url === '/auth/login') {
      return Promise.resolve({
        data: {
          success: true,
          data: {
            token: 'mock-token',
            refreshToken: 'mock-refresh',
            user: {
              id: 1,
              fullName: 'Admin User',
              email: 'admin@bornfit.com',
              role: 'admin'
            }
          }
        }
      });
    }
    return config;
  });
}
```

### Logs yang Seharusnya Muncul:

Ketika login, di console browser seharusnya ada:
```
🚀 Login function called
🌐 API Request: POST /auth/login
🔐 Attempting login with: { email: "admin@bornfit.com" }
✅ Login response: { success: true, data: {...} }
📦 Login response received: {...}
✅ Navigating to dashboard...
```

Jika stuck di "Loading..." atau error, cek:
- ❌ Network error → Backend tidak running
- ❌ 404 Not Found → Route salah
- ❌ 401 Unauthorized → Email/password salah
- ❌ CORS error → CORS tidak di-setup di backend

### Recommended Flow:

1. ✅ Pastikan PostgreSQL running
2. ✅ Create database `bornfit_db`
3. ✅ Run migration di backend
4. ✅ Start backend (`npm start`)
5. ✅ Cek backend accessible: http://localhost:3000
6. ✅ Refresh frontend
7. ✅ Try login lagi

### Contact Points:

- Frontend: http://localhost:5174
- Backend: http://localhost:3000
- API Endpoint: http://localhost:3000/api

Sekarang coba buka browser console (F12) dan lihat apa pesan error yang muncul! 🔍
