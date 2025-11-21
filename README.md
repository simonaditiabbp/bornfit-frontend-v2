# BornFit Frontend - Gym Management System

Frontend aplikasi untuk BornFit Gym Management System menggunakan React, Vite, dan TailwindCSS.

## 📚 Dokumentasi Lengkap

- **[CRUD Operations Guide](CRUD-GUIDE.md)** ⭐ - Panduan lengkap cara menggunakan semua fitur CRUD
- **[Database Setup](DATABASE-SETUP.md)** - Setup PostgreSQL dan seed demo data  
- **[Troubleshooting](TROUBLESHOOTING.md)** - Solusi untuk masalah umum

---

## 🚀 Tech Stack

- **React 19.2** - Library UI
- **Vite 7.2** - Build tool & dev server
- **React Router 6.28** - Routing
- **TailwindCSS 3.4** - Styling
- **Axios** - HTTP client
- **React Query (TanStack Query)** - Data fetching & caching
- **Recharts** - Charts & visualization
- **Lucide React** - Icons

## 📦 Installation

```bash
# Install dependencies
npm install

# Set PowerShell execution policy (jika diperlukan)
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass

# Run development server
npm run dev
```

## 🎨 Features

- Authentication (Login/Register) dengan JWT ✅
- Dashboard dengan charts & analytics ✅
- Membership management (CRUD, plans) ✅
- Class & PT scheduling ✅
- Check-in system dengan barcode scanning ✅
- Reports & analytics dengan date filtering ✅
- Real-time data dengan React Query ✅
- Error handling & loading states ✅
- Toast notifications untuk feedback ✅

## 🔐 Demo Credentials

```
Admin: admin@bornfit.com / admin123
Staff: staff@bornfit.com / staff123
Member: member@bornfit.com / member123
```

## 🔧 Backend Integration

Backend harus running di `http://localhost:3000`

```bash
# Terminal 1 - Backend
cd ../bornfit-backend
npm start

# Terminal 2 - Frontend
npm run dev
```

Server akan berjalan di `http://localhost:5173` atau `http://localhost:5174`

## ✅ Fitur Yang Sudah Berfungsi

### Authentication
- ✅ Login dengan email & password
- ✅ Register user baru
- ✅ Auto token refresh
- ✅ Protected routes
- ✅ Role-based access control

### Dashboard
- ✅ Admin: Stats cards (members, revenue, check-ins)
- ✅ Admin: Charts (revenue trend, member growth)
- ✅ Member: Personal membership info
- ✅ Real-time data dari backend

### Membership Management (COMPLETE ⭐)
- ✅ List memberships dengan search & filter
- ✅ View membership plans
- ✅ **Create/Edit/Delete memberships** dengan form modal
- ✅ **Freeze/Unfreeze membership** dengan 1-click
- ✅ **Transfer membership** (service ready)
- ✅ Status tracking (active, expired, frozen)
- ✅ **Membership Plans CRUD** - create/edit/delete plans dengan tier selection
- ✅ **Membership Tiers CRUD** - manage Silver/Gold/Platinum tiers (MASTER DATA 🔑)
- ✅ Tier-based plan creation dengan level hierarchy
- ✅ Confirmation dialogs untuk delete
- ✅ Toast notifications

### My Bookings (NEW ⭐)
- ✅ View all bookings (classes & PT)
- ✅ Filter by type (all/class/pt)
- ✅ Cancel booking dengan confirmation
- ✅ View booking status & details
- ✅ Real-time data updates

### Class Schedule (ENHANCED ⭐)
- ✅ View class schedule by date
- ✅ Book class (member)
- ✅ Slot availability tracking
- ✅ **Admin: Create/Edit/Delete classes** dengan form
- ✅ **Admin: Manage class instructors & capacity**
- ✅ Cancel booking (via My Bookings)

### PT Schedule (ENHANCED ⭐)
- ✅ View PT schedule by date
- ✅ Book PT session (member)
- ✅ View trainer info & specialization
- ✅ **Admin: Create/Edit/Delete PT sessions** dengan form
- ✅ **Admin: Assign trainers & manage schedule**
- ✅ Cancel booking (via My Bookings)

### Products Management (NEW ⭐)
- ✅ View all products with search & category filter
- ✅ **Create/Edit/Delete products** dengan form modal
- ✅ Stock management & tracking
- ✅ Low stock alerts
- ✅ Product categories
- ✅ SKU tracking
- ✅ Active/Inactive status
- ✅ Price management

### Check-in System (COMPLETE)
- ✅ Check-in dengan barcode/member ID
- ✅ Display member info after check-in
- ✅ Today's check-in list (auto-refresh 30s)
- ✅ Real-time updates
- ✅ Check-in history

### Reports & Analytics
- ✅ Date range filtering
- ✅ Revenue charts
- ✅ Membership distribution
- ✅ Check-in activity
- ✅ Export functionality (backend integrated)

## 🔧 Services Yang Sudah Dibuat

Semua services sudah terintegrasi dengan backend API:

- `authService.js` - Login, register, profile
- `membershipService.js` - Memberships & plans CRUD
- `classService.js` - Class scheduling & booking
- `ptService.js` - PT scheduling & booking  
- `checkinService.js` - Check-in/out operations
- `reportService.js` - Analytics & reports
- `userService.js` - User management

## 🎯 Cara Menggunakan Fitur CRUD

### ⚠️ PENTING: Database Hierarchy (Foreign Key)

Sebelum membuat data, pastikan **MASTER DATA** sudah ada terlebih dahulu:

**1. Membership Tiers** (Master) → **2. Membership Plans** → **3. Memberships**
   - Buat **Tiers** dulu (Silver, Gold, Platinum) di `/memberships/tiers`
   - Baru bisa buat **Plans** dengan pilih tier di `/memberships/plans`
   - Baru bisa buat **Memberships** dengan pilih plan di `/memberships`

**Contoh Setup Awal:**
```
1. Buat Tiers:
   - Silver (Level 1)
   - Gold (Level 2) 
   - Platinum (Level 3)

2. Buat Plans:
   - Silver 1 Month (tier_id: Silver, duration: 1, price: 500000)
   - Gold 3 Months (tier_id: Gold, duration: 3, price: 1400000)
   - Platinum 6 Months (tier_id: Platinum, duration: 6, price: 2700000)

3. Buat Memberships:
   - Pilih user & plan yang sudah dibuat
```

### Membership Tiers (MASTER DATA 🔑)
1. **Create Tier**: Klik "Add Tier" → Isi name (Silver/Gold/Platinum), level (1/2/3), description → Klik "Create Tier"
2. **Edit Tier**: Klik icon Edit → Update data → Klik "Update Tier"
3. **Delete Tier**: Klik icon Trash → Confirm (tidak bisa delete jika masih ada plans yang pakai tier ini)

### Membership Plans
1. **Create Plan**: Klik "Add Plan" → **Pilih Tier** → Isi nama, harga, duration_months, freeze_days, features → Klik "Create Plan"
2. **Edit Plan**: Klik icon Edit pada plan card → Update data (bisa ganti tier) → Klik "Update Plan"
3. **Delete Plan**: Klik icon Trash → Confirm → Plan terhapus

### Membership Management
1. **Create Membership**: Klik tombol "Add Membership" → Pilih user & plan → Isi tanggal → Klik "Create Membership"
2. **Edit Membership**: Klik icon Edit (pensil) pada row membership → Update data → Klik "Update Membership"
3. **Freeze/Unfreeze**: Klik icon Pause/Play untuk freeze atau unfreeze membership aktif
4. **Delete Membership**: Klik icon Trash → Confirm di dialog → Membership terhapus

### Class Schedule
1. **Book Class**: Klik tombol "Book" pada class yang tersedia
2. **View Schedule**: Gunakan date picker untuk lihat jadwal di tanggal tertentu
3. **Cancel Booking**: (akan ditambahkan - perlu API endpoint)

### PT Schedule
1. **Book PT Session**: Klik tombol "Book PT" → Pilih trainer, waktu → Submit
2. **View Schedule**: Filter by date untuk lihat jadwal PT
3. **Cancel Session**: (akan ditambahkan)

### Check-in
1. Masukkan barcode atau member ID
2. Klik "Check In" untuk check-in member
3. List check-in hari ini auto-refresh setiap 30 detik

## 🎯 Yang Masih Bisa Ditambahkan

- ✅ Form modals untuk Create/Edit (SUDAH SELESAI)
- Admin-only Class & PT management (create/edit/delete schedules)
- My Bookings page (lihat dan cancel booking sendiri)
- Upload foto profile
- Payment gateway integration
- Push notifications untuk reminder class/PT
- Mobile responsive improvements
- Advanced filtering & sorting
- Bulk operations
- Export to Excel/PDF (backend sudah ready)
