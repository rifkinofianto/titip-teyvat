import { services } from '@/lib/site';

export const STATUS = {
  menunggu_pembayaran: { label: 'Menunggu pembayaran', tone: 'amber' },
  dibayar: { label: 'Sudah dibayar', tone: 'sky' },
  diproses: { label: 'Sedang diproses', tone: 'violet' },
  selesai: { label: 'Selesai', tone: 'green' },
  dibatalkan: { label: 'Dibatalkan', tone: 'red' },
};

// Urutan status normal sebuah pesanan.
export const STATUS_FLOW = ['menunggu_pembayaran', 'dibayar', 'diproses', 'selesai'];

// Perpindahan status yang boleh dilakukan admin.
export const ADMIN_TRANSITIONS = {
  menunggu_pembayaran: ['dibayar', 'dibatalkan'],
  dibayar: ['diproses', 'dibatalkan'],
  diproses: ['selesai', 'dibatalkan'],
  selesai: [],
  dibatalkan: [],
};

export const ADMIN_ACTION_LABEL = {
  dibayar: 'Tandai sudah dibayar',
  diproses: 'Mulai proses',
  selesai: 'Tandai selesai',
  dibatalkan: 'Batalkan pesanan',
};

export const GAME_SERVERS = ['Asia', 'Europe', 'America', 'TW, HK, MO'];

export const PAYMENT_METHODS = [
  { id: 'transfer', label: 'Transfer bank', desc: 'Transfer manual ke rekening admin.' },
  { id: 'qris', label: 'QRIS', desc: 'Scan kode QRIS dari aplikasi bank atau e-wallet.' },
  { id: 'ewallet', label: 'E-wallet', desc: 'Kirim ke nomor e-wallet admin.' },
];

export const SERVICE_OPTIONS = services.map((s) => ({ id: s.id, title: s.title }));

// ---- Katalog: urutan dan filter harga ----
export const SORT_OPTIONS = [
  { id: 'relevansi', label: 'Relevansi', sql: 'service, id' },
  { id: 'terbaru', label: 'Terbaru', sql: 'created_at DESC, id DESC' },
  { id: 'nama-asc', label: 'Nama, A ke Z', sql: 'name ASC' },
  { id: 'nama-desc', label: 'Nama, Z ke A', sql: 'name DESC' },
  { id: 'harga-asc', label: 'Harga, rendah ke tinggi', sql: 'price ASC, name ASC' },
  { id: 'harga-desc', label: 'Harga, tinggi ke rendah', sql: 'price DESC, name ASC' },
];

export const PRICE_RANGES = [
  { id: 'p1', label: 'Rp0 – Rp50.000', min: 0, max: 50000 },
  { id: 'p2', label: 'Rp50.001 – Rp100.000', min: 50001, max: 100000 },
  { id: 'p3', label: 'Di atas Rp100.000', min: 100001, max: null },
];

export const PER_PAGE = 9;
