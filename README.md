# 2R-Portfolio

**A collaborative portfolio by Rifqi & Rizal.**

2R-Portfolio adalah website portfolio kolaboratif yang dibuat oleh **Rifqi** dan **Rizal** untuk memperkenalkan profil, kemampuan, dan perjalanan kami di dunia pengembangan web.

Website ini memiliki tiga mode tampilan:

- **Rifqi** — Menampilkan portfolio Rifqi sebagai Fullstack Developer.
- **Rizal** — Menampilkan portfolio Rizal sebagai Frontend Developer.
- **Dual** — Menampilkan kedua portfolio dalam satu halaman.

Project ini dibuat menggunakan React, TypeScript, Vite, dan Tailwind CSS dengan desain minimalis bernuansa dark.

---

## 1. Teknologi yang Digunakan

Beberapa teknologi yang digunakan dalam project ini:

- **React** — Library untuk membangun antarmuka website.
- **TypeScript** — JavaScript dengan sistem tipe data.
- **Vite** — Development server dan build tool.
- **Tailwind CSS** — Framework CSS untuk styling.
- **GSAP** — Library untuk membuat animasi.
- **Lucide React** — Library ikon.

---

## 2. Persiapan Sebelum Menjalankan Project

Sebelum menjalankan website, pastikan komputer sudah memiliki:

1. Node.js
2. npm (sudah termasuk ketika menginstal Node.js).
3. Git (opsional, jika ingin melakukan clone repository).
4. Code editor, seperti Visual Studio Code.

### Instalasi Node.js

Node.js dibutuhkan agar kita bisa menjalankan perintah npm dan mengelola package yang digunakan project.

1. Buka website resmi Node.js:

   https://nodejs.org/

2. Download versi **LTS (Long Term Support)**.
3. Jalankan installer yang sudah di-download.
4. Ikuti proses instalasi sampai selesai.
5. Setelah instalasi, buka terminal.

Untuk pengguna Windows, bisa menggunakan Command Prompt, PowerShell, atau terminal di VS Code.

Untuk pengguna macOS atau Linux, bisa menggunakan Terminal.

Periksa apakah Node.js dan npm sudah berhasil terinstal:

```bash
node -v
npm -v
```

Jika keduanya menampilkan nomor versi, berarti instalasi berhasil.

---

## 3. Mendapatkan Project

Jika project sudah tersedia di komputer, langsung buka folder project tersebut.

Jika ingin mengambil project dari GitHub, gunakan:

```bash
git clone URL_REPOSITORY
```

Ganti `URL_REPOSITORY` dengan alamat repository 2R-Portfolio.

---

## 4. Masuk ke Folder Project

Buka terminal, kemudian arahkan terminal ke folder project:

```bash
cd 2R-Portfolio
```

Pastikan terminal sudah berada di dalam folder yang memiliki file `package.json`.

**Tips:** Jika menggunakan Visual Studio Code, buka folder project melalui menu `File > Open Folder`, kemudian buka terminal dengan shortcut:

- Windows/Linux: `Ctrl + Shift + ~`
- macOS: `Control + Shift + ~`

---

## 5. Instalasi Dependencies

Sebelum menjalankan website, kita perlu menginstal semua package yang dibutuhkan.

Jalankan perintah:

```bash
npm install
```

Tunggu sampai proses instalasi selesai.

Perintah ini akan membaca file `package.json` dan menginstal seluruh dependencies yang diperlukan oleh project.

Kita hanya perlu menjalankan perintah ini ketika pertama kali mendapatkan project atau ketika dependencies mengalami perubahan.

---

## 6. Menjalankan Development Server

Setelah instalasi selesai, jalankan:

```bash
npm run dev
```

Jika berhasil, terminal akan menampilkan alamat lokal seperti:

```bash
Local: http://localhost:5173/
```

Buka alamat tersebut melalui browser.

Selamat! Website 2R-Portfolio sudah berjalan di komputer lokal.

Untuk menghentikan development server, tekan:

```bash
Ctrl + C
```

---

## 7. Struktur Project

Berikut gambaran struktur folder utama:

```text
2R-Portfolio/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   │
│   ├── sections/
│   │   ├── Home.tsx
│   │   ├── About.tsx
│   │   ├── Skills.tsx
│   │   └── Contributors.tsx
│   │
│   ├── data/
│   │   └── data.json
│   │
│   ├── lib/
│   │   └── theme.ts
│   │
│   ├── types/
│   │   └── portfolio.ts
│   │
│   ├── App.tsx
│   └── main.tsx
│
├── package.json
└── README.md
```

### Penjelasan Folder

| Folder/File | Fungsi |
|---|---|
| `components/` | Menyimpan komponen yang digunakan kembali, seperti Navbar dan Footer. |
| `sections/` | Menyimpan bagian utama halaman portfolio. |
| `data/` | Menyimpan informasi portfolio Rifqi dan Rizal. |
| `lib/` | Menyimpan konfigurasi dan helper project. |
| `types/` | Menyimpan definisi tipe data TypeScript. |
| `App.tsx` | Mengatur keseluruhan halaman dan mode portfolio. |
| `main.tsx` | Entry point aplikasi React. |

---

## 8. Mengubah Data Portfolio

Informasi Rifqi dan Rizal disimpan di:

```text
src/data/data.json
```

File ini berisi informasi seperti:

- Nama dan profesi.
- Deskripsi diri.
- Informasi tambahan.
- Kategori kemampuan.
- Daftar teknologi yang dikuasai.

Contoh struktur data:

```json
{
  "rifqiData": {
    "name": "Rifqi",
    "role": "Fullstack Developer"
  },
  "rizalData": {
    "name": "Rizal",
    "role": "Frontend Developer"
  }
}
```

Contoh di atas hanya ilustrasi struktur sederhana. Jangan mengganti seluruh isi file dengan contoh tersebut karena project menggunakan struktur data yang lebih lengkap.

Jika ingin memperbarui profil, cukup edit informasi di `data.json` sesuai struktur yang sudah tersedia.

---

## 9. Build Project

Jika ingin membuat versi production, jalankan:

```bash
npm run build
```

Vite akan menghasilkan file production di folder:

```text
dist/
```

Untuk melihat hasil build secara lokal:

```bash
npm run preview
```

---

## 10. Troubleshooting

Beberapa masalah yang mungkin terjadi:

**`node is not recognized` atau `command not found`**

Node.js belum terinstal dengan benar atau belum masuk ke PATH. Coba instal ulang Node.js dan buka kembali terminal.

**`npm install` mengalami error**

Pastikan koneksi internet stabil dan Node.js sudah terinstal.

**`Missing script: dev`**

Pastikan terminal berada di folder project yang benar dan file `package.json` tersedia.

**Port 5173 sudah digunakan**

Vite biasanya akan menggunakan port lain secara otomatis. Periksa alamat yang ditampilkan di terminal.

---

## 11. Tentang Kami

**Rifqi — Fullstack Developer**

Bertanggung jawab dalam pengembangan frontend maupun backend, serta membangun aplikasi web dengan memperhatikan struktur, fungsionalitas, dan pengalaman pengguna.

**Rizal — Frontend Developer**

Berfokus pada pengembangan antarmuka website yang responsif, interaktif, dan mudah digunakan.

2R-Portfolio merupakan project kolaborasi kami untuk belajar, bereksperimen, dan mengembangkan kemampuan dalam membangun produk digital.

---

**Built with curiosity and collaboration.**

© 2026 — Rifqi & Rizal.
