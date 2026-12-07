'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import crypto from 'node:crypto';
import { exec, query, queryOne, transaction } from '@/lib/db';
import { hashPassword, verifyPassword } from '@/lib/password';
import { createSession, destroySession, getUser, requireAdmin } from '@/lib/auth';
import { slugify } from '@/lib/format';
import { ADMIN_TRANSITIONS, GAME_SERVERS, PAYMENT_METHODS, SERVICE_OPTIONS } from '@/lib/constants';
import { payment } from '@/lib/site';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function text(formData, key, max = 200) {
  return String(formData.get(key) ?? '').trim().slice(0, max);
}

// Hanya izinkan redirect ke halaman di website sendiri.
function safeNext(value) {
  return typeof value === 'string' && value.startsWith('/') && !value.startsWith('//') ? value : '/';
}

/* ------------------------- AKUN ------------------------- */

export async function registerAction(_prev, formData) {
  const name = text(formData, 'name', 60);
  const email = text(formData, 'email', 120).toLowerCase();
  const password = String(formData.get('password') ?? '');
  const next = safeNext(formData.get('next'));

  if (name.length < 2) return { error: 'Nama minimal 2 karakter.' };
  if (!EMAIL_RE.test(email)) return { error: 'Format email belum benar.' };
  if (password.length < 8) return { error: 'Password minimal 8 karakter.' };

  if (await queryOne('SELECT id FROM users WHERE email = ?', [email])) {
    return { error: 'Email ini sudah terdaftar. Silakan masuk.' };
  }

  let userId;
  try {
    const result = await exec(
      "INSERT INTO users (name, email, password_hash, role, created_at) VALUES (?, ?, ?, 'customer', ?)",
      [name, email, hashPassword(password), Date.now()]
    );
    userId = result.insertId;
  } catch (err) {
    if (err?.code === 'ER_DUP_ENTRY') return { error: 'Email ini sudah terdaftar. Silakan masuk.' };
    throw err;
  }

  await createSession(userId);
  redirect(next);
}

export async function loginAction(_prev, formData) {
  const email = text(formData, 'email', 120).toLowerCase();
  const password = String(formData.get('password') ?? '');
  const next = safeNext(formData.get('next'));

  const user = await queryOne('SELECT * FROM users WHERE email = ?', [email]);
  if (!user || !verifyPassword(password, user.password_hash)) {
    return { error: 'Email atau password salah.' };
  }

  await createSession(user.id);
  redirect(user.role === 'admin' && next === '/' ? '/admin' : next);
}

export async function logoutAction() {
  await destroySession();
  redirect('/');
}

export async function updateProfileAction(_prev, formData) {
  const user = await getUser();
  if (!user) return { error: 'Sesimu berakhir. Silakan masuk lagi.' };
  const name = text(formData, 'name', 60);
  const email = text(formData, 'email', 120).toLowerCase();
  if (name.length < 2) return { error: 'Nama minimal 2 karakter.' };
  if (!EMAIL_RE.test(email)) return { error: 'Format email belum benar.' };

  const taken = await queryOne('SELECT id FROM users WHERE email = ? AND id <> ?', [email, user.id]);
  if (taken) return { error: 'Email itu sudah dipakai akun lain.' };

  await exec('UPDATE users SET name = ?, email = ? WHERE id = ?', [name, email, user.id]);
  revalidatePath('/', 'layout');
  return { success: 'Informasi akunmu sudah diperbarui.' };
}

export async function changePasswordAction(_prev, formData) {
  const user = await getUser();
  if (!user) return { error: 'Sesimu berakhir. Silakan masuk lagi.' };
  const current = String(formData.get('current') ?? '');
  const next = String(formData.get('next') ?? '');
  if (next.length < 8) return { error: 'Password baru minimal 8 karakter.' };

  const row = await queryOne('SELECT password_hash FROM users WHERE id = ?', [user.id]);
  if (!row || !verifyPassword(current, row.password_hash)) return { error: 'Password saat ini salah.' };

  await exec('UPDATE users SET password_hash = ? WHERE id = ?', [hashPassword(next), user.id]);
  return { success: 'Password berhasil diganti.' };
}

export async function subscribeNewsletterAction(_prev, formData) {
  const email = text(formData, 'email', 120).toLowerCase();
  if (!EMAIL_RE.test(email)) return { error: 'Masukkan alamat email yang valid.' };
  await exec('INSERT IGNORE INTO newsletter_subscribers (email, created_at) VALUES (?, ?)', [email, Date.now()]);
  return { success: 'Terima kasih! Email kamu sudah terdaftar.' };
}

export async function contactAction(_prev, formData) {
  const name = text(formData, 'name', 100);
  const email = text(formData, 'email', 120).toLowerCase();
  const message = text(formData, 'message', 2000);
  if (name.length < 2) return { error: 'Nama minimal 2 karakter.' };
  if (!EMAIL_RE.test(email)) return { error: 'Format email belum benar.' };
  if (message.length < 10) return { error: 'Pesan minimal 10 karakter.' };

  await exec('INSERT INTO contact_messages (name, email, message, created_at) VALUES (?, ?, ?, ?)', [
    name,
    email,
    message,
    Date.now(),
  ]);
  return { success: 'Pesanmu terkirim. Admin akan membalas lewat email atau WhatsApp.' };
}

export async function markMessageHandledAction(formData) {
  await requireAdmin();
  const id = Number(formData.get('id'));
  await exec('UPDATE contact_messages SET handled = 1 - handled WHERE id = ?', [id]);
  revalidatePath('/admin/pesan');
}

/* ------------------------- PESANAN ------------------------- */

function makeOrderCode() {
  const d = new Date();
  const ymd = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
  const rand = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `TT-${ymd}-${rand}`;
}

export async function createOrderAction(_prev, formData) {
  const user = await getUser();
  if (!user) return { error: 'Sesimu berakhir. Silakan masuk lagi.' };

  let rawItems = [];
  try {
    rawItems = JSON.parse(String(formData.get('items') ?? '[]'));
  } catch {
    rawItems = [];
  }

  // Harga TIDAK diambil dari browser. Hanya id dan jumlah yang dipakai.
  const wanted = new Map();
  if (Array.isArray(rawItems)) {
    for (const it of rawItems) {
      const id = Number(it?.id);
      const qty = Math.floor(Number(it?.qty));
      if (!Number.isInteger(id) || !(qty >= 1)) continue;
      wanted.set(id, Math.min((wanted.get(id) ?? 0) + qty, 20));
    }
  }
  if (wanted.size === 0) return { error: 'Keranjangmu masih kosong.' };

  const uid = text(formData, 'uid', 20);
  const server = text(formData, 'server', 30);
  const nickname = text(formData, 'nickname', 40);
  const notes = text(formData, 'notes', 500);
  const method = text(formData, 'method', 20);

  if (!/^\d{9,10}$/.test(uid)) return { error: 'UID Genshin harus berupa 9 atau 10 angka.' };
  if (!GAME_SERVERS.includes(server)) return { error: 'Pilih server game yang tersedia.' };
  if (!PAYMENT_METHODS.some((m) => m.id === method)) return { error: 'Pilih metode pembayaran.' };

  const ids = [...wanted.keys()];
  const products = await query(`SELECT * FROM products WHERE active = 1 AND id IN (${ids.map(() => '?').join(',')})`, ids);
  if (products.length !== ids.length) {
    return { error: 'Sebagian layanan di keranjangmu sudah tidak tersedia. Hapus lalu coba lagi.' };
  }

  const total = products.reduce((sum, p) => sum + p.price * wanted.get(p.id), 0);

  const orderId = await transaction(async (conn) => {
    const [res] = await conn.query(
      `INSERT INTO orders (code, user_id, status, payment_method, game_uid, game_server, nickname, notes, total, created_at)
       VALUES (?, ?, 'menunggu_pembayaran', ?, ?, ?, ?, ?, ?, ?)`,
      [makeOrderCode(), user.id, method, uid, server, nickname, notes, total, Date.now()]
    );
    for (const p of products) {
      await conn.query('INSERT INTO order_items (order_id, product_id, name, unit_price, qty) VALUES (?, ?, ?, ?, ?)', [
        res.insertId,
        p.id,
        p.name,
        p.price,
        wanted.get(p.id),
      ]);
    }
    return res.insertId;
  });

  redirect(`/pesanan/${orderId}?baru=1`);
}

async function ownOrder(orderId) {
  const user = await getUser();
  if (!user) return null;
  return queryOne('SELECT * FROM orders WHERE id = ? AND user_id = ?', [orderId, user.id]);
}

// Mode demo: menandai pesanan sebagai sudah dibayar tanpa payment gateway sungguhan.
export async function simulatePaymentAction(formData) {
  if (!payment.demo) return;
  const orderId = Number(formData.get('orderId'));
  const order = await ownOrder(orderId);
  if (!order || order.status !== 'menunggu_pembayaran') return;

  await exec("UPDATE orders SET status = 'dibayar', paid_at = ? WHERE id = ?", [Date.now(), orderId]);
  revalidatePath(`/pesanan/${orderId}`);
  revalidatePath('/pesanan');
}

export async function cancelOrderAction(formData) {
  const orderId = Number(formData.get('orderId'));
  const order = await ownOrder(orderId);
  if (!order || order.status !== 'menunggu_pembayaran') return;

  await exec("UPDATE orders SET status = 'dibatalkan' WHERE id = ?", [orderId]);
  revalidatePath(`/pesanan/${orderId}`);
  revalidatePath('/pesanan');
}

/* ------------------------- ADMIN ------------------------- */

export async function adminUpdateStatusAction(formData) {
  await requireAdmin();
  const orderId = Number(formData.get('orderId'));
  const status = text(formData, 'status', 30);

  const order = await queryOne('SELECT * FROM orders WHERE id = ?', [orderId]);
  if (!order || !(ADMIN_TRANSITIONS[order.status] ?? []).includes(status)) return;

  await exec('UPDATE orders SET status = ?, paid_at = COALESCE(paid_at, ?) WHERE id = ?', [
    status,
    status === 'dibayar' ? Date.now() : null,
    orderId,
  ]);
  revalidatePath(`/admin/pesanan/${orderId}`);
  revalidatePath('/admin/pesanan');
  revalidatePath('/admin');
}

export async function saveProductAction(_prev, formData) {
  await requireAdmin();
  const id = Number(formData.get('id')) || null;
  const name = text(formData, 'name', 80);
  const service = text(formData, 'service', 20);
  const description = text(formData, 'description', 400);
  const features = String(formData.get('features') ?? '')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .slice(0, 8)
    .join('\n');
  const price = Math.floor(Number(formData.get('price')));
  const unit = text(formData, 'unit', 30) || 'per paket';
  const active = formData.get('active') === 'on' ? 1 : 0;

  if (name.length < 3) return { error: 'Nama produk minimal 3 karakter.' };
  if (!SERVICE_OPTIONS.some((s) => s.id === service)) return { error: 'Pilih kategori layanan.' };
  if (!Number.isFinite(price) || price < 0 || price > 100_000_000) return { error: 'Harga tidak valid.' };

  if (id) {
    await exec(
      'UPDATE products SET name=?, service=?, description=?, features=?, price=?, unit=?, active=? WHERE id=?',
      [name, service, description, features, price, unit, active, id]
    );
  } else {
    const base = slugify(name) || 'produk';
    let slug = base;
    let n = 2;
    while (await queryOne('SELECT 1 AS x FROM products WHERE slug = ?', [slug])) slug = `${base}-${n++}`;
    await exec(
      'INSERT INTO products (slug, service, name, description, features, price, unit, active, created_at) VALUES (?,?,?,?,?,?,?,?,?)',
      [slug, service, name, description, features, price, unit, active, Date.now()]
    );
  }

  revalidatePath('/layanan');
  revalidatePath('/admin/produk');
  redirect('/admin/produk');
}

export async function toggleProductAction(formData) {
  await requireAdmin();
  const id = Number(formData.get('id'));
  await exec('UPDATE products SET active = 1 - active WHERE id = ?', [id]);
  revalidatePath('/layanan');
  revalidatePath('/admin/produk');
}
