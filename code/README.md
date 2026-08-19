# 💻 Direktori Code & Design Tokens — IAKA HUB 360°

Direktori ini berisi representasi kode dari Design System IAKA HUB 360° yang siap diintegrasikan ke Stitch, TailwindCSS, CSS Modules, atau framework frontend.

## 1. Daftar File Code
| Nama File | Format | Deskripsi |
| :--- | :--- | :--- |
| `DESIGN_TOKENS.json` | JSON | Token standar (warna, tipografi, radius, elevasi, spacing) untuk import ke design tools |
| `tailwind_theme.js` | JavaScript | Preset konfigurasi tema TailwindCSS v3/v4 |

## 2. Cara Menggunakan
- Impor `DESIGN_TOKENS.json` saat menghubungkan Stitch dengan automated token pipeline.
- Gunakan `tailwind_theme.js` di file `tailwind.config.js` untuk menerapkan palet warna resmi PERURI.
