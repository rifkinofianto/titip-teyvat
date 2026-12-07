# Titip Teyvat – Toko Online bergaya PrestaShop 9.1 (Hummingbird)

Toko online jasa joki dan rawat akun Genshin Impact.
Tata letaknya meniru tema bawaan **PrestaShop 9.1 (Hummingbird)**, tetapi dibangun dengan
**Next.js 14 (App Router) · JavaScript · Tailwind CSS · MySQL**.

## Kesetaraan dengan PrestaShop

| PrestaShop (front office) | Di proyek ini |
|---|---|
| Header: bar kontak, logo, kotak cari, akun, keranjang, menu kategori | `components/shop/Header.js` |
| Slider beranda (ps_imageslider) | `components/shop/ImageSlider.js`, isi di `lib/site.js` (`slides`) |
| Blok reassurance | `reassurance` di `lib/site.js` |
| Produk populer, produk baru, belanja per kategori | `app/(shop)/page.js` |
| Halaman kategori: kolom kiri (kategori + filter harga), urutkan, grid, pagination | `components/shop/Listing.js` |
| Halaman produk: gambar, harga, jumlah, tambah ke keranjang, tab, produk terkait | `app/(shop)/layanan/[slug]/page.js` |
| Modal "Produk berhasil ditambahkan ke keranjang" | `components/shop/CartModal.js` |
| Halaman keranjang dengan ringkasan | `components/shop/CartView.js` |
| Checkout bertahap (accordion) | `components/forms/CheckoutForm.js` |
| Login, buat akun, Akun saya, Informasi pribadi, Riwayat pesanan | `app/(shop)/masuk`, `daftar`, `akun`, `pesanan` |
| Halaman CMS (Tentang kami, Syarat, dll.) | `app/(shop)/halaman/[slug]`, isi di `lib/site.js` (`cmsPages`) |
| Formulir kontak dan newsletter | `app/(shop)/kontak`, `components/forms/NewsletterForm.js` |
| Footer: newsletter, kolom link, informasi toko | `components/shop/Footer.js` |
| Back office: menu samping, Dasbor, Pesanan, Katalog > Produk, Pelanggan, Pesan | `app/(admin)/admin/*` |

Catatan: ini replika **struktur dan alur** tema, bukan salinan piksel-demi-piksel. Warna utama bisa diganti
di satu tempat (`tailwind.config.js` → `colors.primary`).

## Menjalankan di komputer

Kebutuhan: **Node.js 18.17+** dan **MySQL** (atau MariaDB).

1. Nyalakan MySQL (cara termudah: XAMPP atau Laragon, klik *Start* pada MySQL).
2. Salin `.env.example` menjadi `.env.local`. Nilai bawaan cocok untuk XAMPP/Laragon.
3. Jalankan:

```bash
npm install
npm run dev
```

Buka http://localhost:3000. Saat pertama dijalankan, aplikasi membuat database, tabel,
12 produk contoh, dan satu akun admin secara otomatis. Skema juga tersedia di `schema.sql`
(untuk impor manual lewat phpMyAdmin).

Mode produksi: `npm run build` lalu `npm start`.

## Akun admin

Login di `/masuk`: `admin@titipteyvat.com` / `admin12345`.
**Ganti sebelum dipakai sungguhan** lewat `ADMIN_EMAIL` dan `ADMIN_PASSWORD` di `.env.local`
(berlaku saat database pertama kali dibuat). Setelah login, admin diarahkan ke `/admin`.

## Yang perlu kamu sesuaikan

1. `lib/site.js`: nomor WhatsApp, email, alamat, alamat website, info pembayaran, slider, teks halaman informasi.
2. **Harga produk**: harga bawaan hanya contoh. Ubah lewat Panel admin → Produk.
3. **Syarat dan ketentuan** di `lib/site.js` adalah teks contoh. Sesuaikan dengan kebijakan tokomu.
4. `payment.demo`: `true` menampilkan tombol "Simulasikan pembayaran berhasil". Ubah ke `false`
   kalau pembayaran dikonfirmasi manual oleh admin.
5. Gambar produk per kategori ada di `public/images/produk/`, slide di `public/images/slide-*.png`.

## Struktur folder

```
app/(shop)/       halaman toko (beranda, layanan, kategori, keranjang, checkout, akun, pesanan, halaman, kontak)
app/(admin)/      panel admin (dasbor, pesanan, produk, pelanggan, pesan)
components/       komponen UI (shop/, admin/, forms/)
lib/site.js       konten dan pengaturan toko
lib/db.js         koneksi MySQL, pembuatan tabel otomatis, helper query
lib/actions.js    server actions (akun, pesanan, admin)
lib/auth.js       sesi dan proteksi halaman
schema.sql        skema tabel (opsional)
```

## Deploy

- **VPS**: pasang Node.js, MySQL, dan Nginx. Jalankan dengan `pm2 start npm --name titip-teyvat -- start`, lalu pasang HTTPS (Certbot).
- **Vercel / Railway / Render**: pakai database MySQL online (Railway MySQL, Aiven, TiDB Cloud, dll.) dan isi `DB_*`
  di environment platform. Jika wajib SSL, set `DB_SSL=true`.

Di produksi, set `COOKIE_SECURE=true` dan ganti password admin.

## Catatan

- Pembayaran belum terhubung ke payment gateway sungguhan (Midtrans, Xendit, dll.).
- Keamanan dasar: harga dihitung ulang di server, query berparameter, password di-hash (scrypt), sesi cookie httpOnly,
  halaman admin hanya untuk peran admin. Form checkout tidak meminta password game.
- Ikon dan gambar adalah desain orisinal, bukan aset resmi game. Footer memuat pernyataan bahwa
  Titip Teyvat tidak berafiliasi dengan HoYoverse. Jangan dihapus.
