# Pertemuan 9: Framework CSS dan React (1) - KSM Multimedia 2026

Proyek tugas praktikum Frontend Web Development pertemuan ke-9 mengenai integrasi **CSS Framework (Tailwind CSS)**, **React.js (Vite)**, dan navigasi multi-halaman berbasis Single Page Application (SPA) menggunakan **React Router DOM**.

---

## 🚀 Fitur & Halaman

Sesuai dengan ketentuan tugas pada modul:
1. **Styling Murni Tailwind CSS**: Seluruh komponen, layout, tipografi, dan navigasi dirancang menggunakan utility classes Tailwind CSS secara modern dan responsif.
2. **React Router DOM Routing**:
   - `/` : **Menu Navigasi Utama** (Card navigasi terpusat dengan tautan ke halaman Home, Dream, dan Hobby).
   - `/home` : **Halaman Home** (Menampilkan profil lengkap: nama, jurusan, deskripsi singkat, serta keahlian teknologi).
   - `/hobby` : **Halaman Hobby** (Menampilkan daftar hobi dan minat dengan kartu interaktif).
   - `/dream` : **Halaman Dream** (Menampilkan visi, roadmap karir, dan cita-cita di masa depan).
   - `*` : **404 Not Found** (Halaman fallback untuk rute yang tidak terdaftar).
3. **Komponen Modular**:
   - `Navbar`: Navigasi global responsif dengan indikator link aktif.
   - `Footer`: Informasi copyright dan modul pertemuan 9.

---

## 🛠️ Tech Stack

- **React 19** + **Vite**
- **Tailwind CSS v4**
- **React Router DOM v7**
- **Lucide React** (Icons)

---

## 💻 Cara Menjalankan Proyek di Lokal

1. **Clone repositori**:
   ```bash
   git clone https://github.com/arkhabw/p9-css.git
   cd p9-css
   ```

2. **Instal dependensi**:
   ```bash
   npm install
   ```

3. **Jalankan development server**:
   ```bash
   npm run dev
   ```

4. **Build untuk produksi**:
   ```bash
   npm run build
   ```

---

## 📁 Struktur Direktori

```text
p9-css/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx        # Komponen header navigasi
│   │   └── Footer.jsx        # Komponen footer
│   ├── pages/
│   │   ├── MainMenu.jsx      # Halaman rute '/'
│   │   ├── Home.jsx          # Halaman rute '/home'
│   │   ├── Hobby.jsx         # Halaman rute '/hobby'
│   │   ├── Dream.jsx         # Halaman rute '/dream'
│   │   └── NotFound.jsx      # Halaman rute 404
│   ├── App.jsx               # Pengaturan routing React Router DOM
│   ├── index.css             # Konfigurasi Tailwind CSS
│   └── main.jsx              # Entry point React
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

Dibuat untuk memenuhi Tugas Praktikum Pertemuan 9 Departemen Akademik - KSM Multimedia 2026.
