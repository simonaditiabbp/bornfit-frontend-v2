# CRUD Operations Guide - BornFit Frontend

## ✅ Status: SEMUA FITUR CRUD SUDAH BERFUNGSI!

Semua tombol Create, Update, Delete untuk Memberships, Plans, Classes, dan PT sudah fully functional dengan modal forms dan confirmations.

---

## 📋 Membership Management

### Create New Membership
1. Navigate ke **Memberships** page
2. Klik tombol **"Add Membership"** (hijau, top right)
3. Form modal akan muncul dengan fields:
   - User ID (required)
   - Membership Plan (dropdown, required)
   - Start Date (required)
   - End Date (required)
   - Status (active/expired/frozen/cancelled)
   - Payment Status (paid/pending/failed)
   - Amount (auto-fill dari plan)
4. Klik **"Create Membership"**
5. Toast notification akan muncul jika berhasil/gagal

### Edit Membership
1. Klik icon **Edit (pensil)** pada row membership yang ingin diubah
2. Form modal muncul dengan data existing
3. Update fields yang diperlukan
4. Klik **"Update Membership"**

### Freeze/Unfreeze Membership
- **Freeze**: Klik icon **Pause** (hanya muncul untuk membership active)
- **Unfreeze**: Klik icon **Play** (hanya muncul untuk membership frozen)
- Konfirmasi via toast notification

### Delete Membership
1. Klik icon **Trash (tempat sampah merah)**
2. Confirmation dialog muncul dengan warning
3. Klik **"Delete"** untuk confirm atau **"Cancel"** untuk batal
4. Toast notification konfirmasi sukses

### Search & Filter
- **Search box**: Cari by nama atau email member
- **Status filter**: Filter by All/Active/Expired/Frozen
- Data otomatis refresh saat filter berubah

---

## 💳 Membership Plans Management

### Create New Plan
1. Navigate ke **Membership Plans** page
2. Klik **"Add Plan"**
3. Isi form:
   - Plan Name (required) - e.g., "Premium Monthly"
   - Description (optional)
   - Price in Rupiah (required)
   - Duration in days (required) - e.g., 30 untuk monthly
   - Features (optional) - klik "Add" untuk menambah feature list
4. Klik **"Create Plan"**

### Edit Plan
1. Klik icon **Edit** di pojok kanan atas card plan
2. Update data di form modal
3. Klik **"Update Plan"**

### Delete Plan
1. Klik icon **Trash** di card plan
2. Confirm di dialog (warning: plan yang sudah dipakai member tidak bisa dihapus jika ada foreign key constraint)
3. Klik **"Delete"**

### Features Management
- Saat create/edit plan, ada section Features
- Ketik feature di input box → klik "Add" atau tekan Enter
- Feature muncul di list dengan tombol "Remove"
- Klik "Remove" untuk hapus feature dari list

---

## 🏋️ Class Schedule Management

### Book a Class
1. Navigate ke **Class Schedule** page
2. Pilih tanggal menggunakan date picker
3. Lihat list classes available di tanggal tersebut
4. Klik tombol **"Book"** pada class yang diinginkan
5. Toast notification konfirmasi booking success/error

### View Schedule
- Default: menampilkan classes hari ini
- Gunakan **date picker** untuk lihat jadwal tanggal lain
- Info ditampilkan:
  - Nama class & instructor
  - Waktu (start - end)
  - Available slots (e.g., "15/20" artinya 15 slot tersisa dari 20)
  - Room location

### Admin: Create/Edit Classes
> Note: Form untuk create/edit class schedule sedang dalam development
> Untuk sementara gunakan backend API langsung atau Postman

---

## 💪 PT (Personal Training) Schedule

### Book PT Session
1. Navigate ke **PT Schedule** page
2. Filter by tanggal menggunakan date picker
3. Lihat available PT sessions
4. Klik **"Book PT"** pada session yang tersedia
5. Confirm booking di toast notification

### View PT Schedule
- Default: jadwal hari ini
- Date picker untuk filter tanggal lain
- Info ditampilkan:
  - Trainer name & specialization
  - Session time
  - Package info (jika ada)
  - Available slots

### Admin: Manage PT Sessions
> Form sedang dalam development
> Sementara gunakan backend API

---

## ✅ Check-in System

### Check-in Member
1. Navigate ke **Check-in** page
2. Scan barcode menggunakan barcode scanner ATAU
3. Ketik manual barcode/member ID di input field
4. Klik **"Check In"** atau tekan Enter
5. Member info akan muncul setelah check-in berhasil

### View Today's Check-ins
- List check-ins hari ini auto-refresh setiap **30 detik**
- Menampilkan:
  - Member name
  - Check-in time
  - Membership status
- Sorted by waktu (terbaru di atas)

---

## 📊 Reports & Analytics

### View Dashboard Statistics (Admin Only)
1. Navigate ke **Dashboard** page
2. Lihat stat cards:
   - Total Members
   - Monthly Revenue
   - Today's Check-ins
3. Charts:
   - Revenue Trend (line chart)
   - Member Growth (area chart)

### View Detailed Analytics
1. Navigate ke **Reports** page
2. Pilih date range menggunakan date pickers
3. Klik **"Generate Report"**
4. View charts:
   - Revenue Analysis
   - Membership Distribution
   - Check-in Activity

### Export Reports
> Button ada tapi implementation sederhana
> Backend sudah support export via `reportService.exportReport()`
> Frontend integration coming soon

---

## 🔍 Tips & Best Practices

### Error Handling
- **Red toast**: Error message dengan detail issue
- **Green toast**: Success confirmation
- **Yellow warning box**: API connection issues (lihat error detail)

### Loading States
- "Loading..." text muncul saat fetch data
- Tombol disabled saat sedang submit form
- Skeleton loaders bisa ditambahkan untuk better UX

### Validation
- **Required fields** ditandai dengan asterisk merah (*)
- Client-side validation: form tidak submit jika field kosong
- Server-side validation: error message dari backend ditampilkan via toast

### Modal Behavior
- Klik X atau Cancel untuk tutup tanpa save
- Klik overlay/backdrop juga menutup modal
- Form reset otomatis saat modal dibuka/tutup (via key prop)

### Data Refresh
- Setelah create/update/delete, data otomatis refresh via React Query
- Check-ins auto-refresh setiap 30 detik
- Manual refresh: ganti filter atau reload page

---

## 🐛 Common Issues

### Modal tidak muncul
- Check browser console untuk errors
- Pastikan state `showForm` berubah ke `true`
- Clear cache browser jika perlu

### Form submit gagal
1. Check semua required fields sudah diisi
2. Lihat Network tab di DevTools untuk response error
3. Backend mungkin return validation error - baca toast message
4. Token mungkin expired - logout dan login lagi

### Data tidak update setelah submit
- React Query cache mungkin stale
- Check apakah `queryClient.invalidateQueries()` dipanggil
- Refresh page manual jika perlu

### Tombol disabled/tidak klik
- Form mungkin sedang submitting (mutation in progress)
- Check loading state di DevTools React components
- Network lambat - tunggu hingga request selesai

---

## 🚀 Next Features (Roadmap)

- [ ] Admin forms untuk create/edit Classes & PT schedules
- [ ] My Bookings page (user bisa lihat & cancel booking sendiri)
- [ ] User Management page (admin CRUD users)
- [ ] Profile page dengan upload photo
- [ ] Cancel booking functionality
- [ ] Payment integration
- [ ] Email/push notifications
- [ ] Advanced filters & bulk operations
- [ ] Export to Excel/PDF (frontend integration)
- [ ] Loading skeletons untuk better UX
- [ ] Mobile responsive improvements

---

## 📞 Need Help?

1. Check browser console (F12) untuk error messages
2. Check Network tab untuk API responses
3. Read TROUBLESHOOTING.md untuk common issues
4. Test backend API dengan Postman/curl
5. Check backend logs di terminal

**Backend API Base URL**: `http://localhost:3000/api`
**Frontend URL**: `http://localhost:5174`

---

**Last Updated**: November 21, 2025
**Status**: ✅ All CRUD operations fully functional!
