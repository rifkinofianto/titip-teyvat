// ============================================================
//  PUSAT PENGATURAN TOKO
//  Nama toko, kontak, kategori, slider, halaman informasi, dan
//  info pembayaran semuanya bisa diubah dari file ini.
// ============================================================

export const site = {
  name: 'Titip Teyvat',
  tagline: 'Joki & rawat akun Genshin Impact',
  description:
    'Titip Teyvat melayani joki dan perawatan akun Genshin Impact: daily commission, eksplorasi, Spiral Abyss, event, dan farming. Pilih paket, checkout, dan pantau pesananmu.',

  // GANTI: alamat website asli kamu (dipakai untuk SEO dan preview link).
  url: 'https://titipteyvat.example',

  // GANTI: nomor WhatsApp admin. Format internasional, tanpa "+" dan tanpa "0" di depan.
  // Contoh: 0812-3456-7890  ->  6281234567890
  whatsapp: '6281234567890',
  whatsappDisplay: '0812-3456-7890',

  // GANTI: email dan alamat yang tampil di footer dan halaman kontak.
  email: 'halo@titipteyvat.example',
  address: 'Depok, Jawa Barat, Indonesia',
  instagram: '',
};

export function waLink(message = 'Halo Titip Teyvat, saya mau tanya layanan joki / rawat akun Genshin Impact.') {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

// Kategori toko (setara kategori di PrestaShop). "id" harus sama dengan kolom `service` pada produk.
export const services = [
  { id: 'daily', title: 'Daily Commission', description: 'Misi harian dikerjakan rutin dan hadiahnya diklaim.' },
  { id: 'eksplorasi', title: 'Eksplorasi & Quest', description: 'Buka peta, kumpulkan chest, dan selesaikan quest.' },
  { id: 'abyss', title: 'Spiral Abyss', description: 'Clear Spiral Abyss untuk hadiah di setiap periode.' },
  { id: 'event', title: 'Event Terbatas', description: 'Ikuti event dan klaim hadiah sebelum waktunya habis.' },
  { id: 'rawat', title: 'Rawat Akun', description: 'Perawatan rutin agar akunmu selalu aktif dan up to date.' },
  { id: 'farming', title: 'Farming Material & Artifact', description: 'Farming bahan ascension, talent, dan artifact.' },
];

// Slide di beranda. Gambar ada di public/images.
export const slides = [
  { src: '/images/slide-1.png', alt: 'Joki dan rawat akun Genshin Impact', href: '/layanan' },
  { src: '/images/slide-2.png', alt: 'Titip akun, tenang hati. Pilih paket layanan', href: '/layanan' },
  { src: '/images/slide-3.png', alt: 'Paket rawat akun harian, mingguan, dan bulanan', href: '/kategori/rawat' },
];

// Blok keunggulan di beranda dan halaman produk.
export const reassurance = [
  { title: 'Tanya dulu, gratis', text: 'Konsultasikan target akunmu ke admin lewat WhatsApp sebelum memesan.' },
  { title: 'Progres lewat chat', text: 'Kamu dikabari tiap tahap pengerjaan, jadi tidak perlu menebak-nebak.' },
  { title: 'Pemesanan mudah', text: 'Pilih paket, checkout, lalu pantau status pesananmu dari akun.' },
];

// Info pembayaran yang ditampilkan setelah checkout.
// GANTI dengan data aslimu. Nilai di bawah hanya contoh.
export const payment = {
  // true = tombol "Simulasikan pembayaran berhasil" tampil (cocok untuk demo tugas kuliah).
  // Ubah ke false kalau pembayaran dikonfirmasi manual oleh admin.
  demo: true,
  transfer: { bank: 'BCA', number: '1234567890', holder: 'Titip Teyvat' },
  ewallet: { provider: 'DANA / GoPay / OVO', number: '081234567890', holder: 'Titip Teyvat' },
  qris: 'Kode QRIS akan dikirim admin lewat WhatsApp setelah kamu menekan konfirmasi.',
};

// Kolom footer (setara blok "Our company" dan "Your account" di PrestaShop).
export const footerColumns = [
  {
    title: 'Layanan',
    links: [
      { href: '/layanan?urut=terbaru', label: 'Layanan terbaru' },
      { href: '/layanan', label: 'Semua layanan' },
      { href: '/kategori/rawat', label: 'Paket rawat akun' },
      { href: '/kategori/abyss', label: 'Spiral Abyss' },
    ],
  },
  {
    title: 'Perusahaan kami',
    links: [
      { href: '/halaman/tentang-kami', label: 'Tentang kami' },
      { href: '/halaman/cara-pemesanan', label: 'Cara pemesanan' },
      { href: '/halaman/syarat-ketentuan', label: 'Syarat dan ketentuan' },
      { href: '/halaman/risiko-dan-keamanan', label: 'Risiko dan keamanan' },
      { href: '/halaman/faq', label: 'Pertanyaan umum' },
      { href: '/kontak', label: 'Hubungi kami' },
    ],
  },
  {
    title: 'Akun kamu',
    links: [
      { href: '/akun/informasi', label: 'Informasi pribadi' },
      { href: '/pesanan', label: 'Pesanan' },
      { href: '/keranjang', label: 'Keranjang' },
      { href: '/masuk', label: 'Masuk' },
    ],
  },
];

/* ------------------------- Halaman informasi (CMS) ------------------------- */

export const steps = [
  {
    title: 'Pilih paket dan masukkan ke keranjang',
    body: 'Telusuri kategori atau gunakan pencarian, lalu tambahkan paket yang kamu butuhkan.',
  },
  {
    title: 'Checkout',
    body: 'Isi UID, server, dan catatan target, lalu pilih metode pembayaran. Jangan tulis password game di form ini.',
  },
  {
    title: 'Bayar dan konfirmasi',
    body: 'Ikuti petunjuk pembayaran di halaman pesanan, lalu kirim bukti bayar ke admin lewat WhatsApp.',
  },
  {
    title: 'Pengerjaan dan serah terima',
    body: 'Admin menghubungimu untuk detail login dan jadwal. Progres dikabari lewat chat. Setelah selesai, segera ganti password akunmu.',
  },
];

export const notices = [
  {
    title: 'Joki melanggar ketentuan layanan HoYoverse',
    body: 'Memberi akses akun ke orang lain bisa berujung sanksi dari pihak game. Kami tidak menjanjikan akun bebas risiko, dan keputusan akhir ada di tanganmu.',
  },
  {
    title: 'Pakai akun yang siap kamu risikokan',
    body: 'Sebaiknya jangan titipkan akun yang bernilai besar atau sulit tergantikan sebelum kamu memahami risikonya.',
  },
  {
    title: 'Akses hanya untuk pesananmu',
    body: 'Data akun dipakai khusus untuk mengerjakan pesananmu. Ganti password setelah pesanan selesai.',
  },
  {
    title: 'Tanya dulu, putuskan belakangan',
    body: 'Konsultasi dengan admin tidak mengikat. Tanyakan semua hal yang masih membuatmu ragu sebelum memesan.',
  },
];

export const faqs = [
  {
    q: 'Apakah akun saya aman kalau dijokikan?',
    a: 'Tidak ada joki yang bisa menjamin 100% aman, karena penggunaan akun oleh orang lain melanggar ketentuan layanan HoYoverse. Kami mengerjakan dengan hati-hati dan terbuka soal risikonya. Tanyakan detailnya ke admin sebelum memesan.',
  },
  {
    q: 'Berapa lama pengerjaan satu pesanan?',
    a: 'Tergantung layanan dan targetnya. Daily commission selesai dalam hitungan jam setiap harinya, sedangkan eksplorasi atau farming bisa memakan beberapa hari. Admin akan memberi perkiraan waktu setelah pesanan dibuat.',
  },
  {
    q: 'Informasi apa yang perlu saya berikan?',
    a: 'UID, server, dan target pengerjaan diisi saat checkout. Detail login akun diminta admin lewat WhatsApp setelah pembayaran, bukan lewat website.',
  },
  {
    q: 'Bagaimana cara pembayarannya?',
    a: 'Pilih metode pembayaran saat checkout. Petunjuknya muncul di halaman pesanan. Kirim bukti bayar ke admin agar pesananmu segera diproses.',
  },
  {
    q: 'Bisakah saya meminta target yang spesifik?',
    a: 'Bisa. Tulis targetmu di kolom catatan saat checkout, atau konsultasikan dulu ke admin lewat WhatsApp.',
  },
  {
    q: 'Apa yang harus saya lakukan setelah pesanan selesai?',
    a: 'Segera ganti password akunmu dan periksa hasil pengerjaan. Kalau ada yang kurang sesuai, kabari admin lewat chat yang sama.',
  },
];

// Isi halaman /halaman/[slug]. Contoh teks, sesuaikan dengan kebijakan tokomu.
export const cmsPages = {
  'tentang-kami': {
    title: 'Tentang kami',
    sections: [
      {
        paragraphs: [
          'Titip Teyvat adalah layanan joki dan perawatan akun Genshin Impact. Kami membantu pemain yang sibuk agar akunnya tetap berkembang: dari misi harian, eksplorasi, Spiral Abyss, dan event, sampai farming material dan artifact.',
          'Kamu memilih paket di toko, melakukan checkout, lalu memantau status pesanan dari akunmu. Setiap tahap pengerjaan dikabari lewat chat.',
        ],
      },
      {
        heading: 'Yang kami pegang',
        list: [
          'Terbuka soal risiko: kami tidak menjanjikan akun bebas risiko.',
          'Harga tertera jelas di tiap paket.',
          'Data akun dipakai khusus untuk mengerjakan pesananmu.',
        ],
      },
      {
        paragraphs: [
          'Titip Teyvat adalah layanan independen dan tidak berafiliasi dengan, didukung, atau disponsori oleh HoYoverse. Genshin Impact dan nama-nama terkait adalah merek dagang milik pemiliknya masing-masing.',
        ],
      },
    ],
  },
  'cara-pemesanan': { title: 'Cara pemesanan', steps: true },
  'syarat-ketentuan': {
    title: 'Syarat dan ketentuan',
    sections: [
      {
        paragraphs: ['Dengan membuat pesanan di Titip Teyvat, kamu menyetujui ketentuan berikut. (Teks contoh, sesuaikan dengan kebijakan tokomu.)'],
      },
      {
        heading: 'Pesanan dan pembayaran',
        list: [
          'Harga yang berlaku adalah harga yang tertera saat pesanan dibuat.',
          'Pesanan mulai dikerjakan setelah pembayaran dikonfirmasi.',
          'Pesanan yang belum dibayar dapat dibatalkan kapan saja dari halaman pesanan.',
        ],
      },
      {
        heading: 'Tanggung jawab pelanggan',
        list: [
          'Data yang kamu berikan (UID, server, target) harus benar.',
          'Kamu memahami bahwa penggunaan akun oleh pihak lain melanggar ketentuan layanan HoYoverse dan berisiko terkena sanksi.',
          'Jangan membagikan password game melalui kolom catatan di website.',
        ],
      },
      {
        heading: 'Perubahan dan pembatalan setelah pembayaran',
        paragraphs: ['Hubungi admin lewat WhatsApp. Penanganannya disesuaikan dengan progres pesanan.'],
      },
    ],
  },
  'risiko-dan-keamanan': { title: 'Risiko dan keamanan', notices: true },
  faq: { title: 'Pertanyaan umum', faqs: true },
};
