import { query, queryOne } from '@/lib/db';
import { PER_PAGE, PRICE_RANGES, SORT_OPTIONS } from '@/lib/constants';

function buildWhere({ service, q, price, includeInactive }) {
  const where = [];
  const args = [];
  if (!includeInactive) where.push('active = 1');
  if (service) {
    where.push('service = ?');
    args.push(service);
  }
  if (q) {
    where.push('(name LIKE ? OR description LIKE ?)');
    args.push(`%${q}%`, `%${q}%`);
  }
  const range = PRICE_RANGES.find((r) => r.id === price);
  if (range) {
    where.push('price >= ?');
    args.push(range.min);
    if (range.max !== null) {
      where.push('price <= ?');
      args.push(range.max);
    }
  }
  return { sql: where.length ? `WHERE ${where.join(' AND ')}` : '', args };
}

/** Daftar produk dengan filter, urutan, dan halaman (untuk halaman kategori). */
export async function listProductsPaged({ service, q, price, sort = 'relevansi', page = 1, perPage = PER_PAGE } = {}) {
  const { sql, args } = buildWhere({ service, q, price });
  const orderBy = (SORT_OPTIONS.find((s) => s.id === sort) ?? SORT_OPTIONS[0]).sql;
  const total = Number((await queryOne(`SELECT COUNT(*) AS n FROM products ${sql}`, args)).n);
  const pages = Math.max(1, Math.ceil(total / perPage));
  const current = Math.min(Math.max(1, page), pages);
  const rows = await query(`SELECT * FROM products ${sql} ORDER BY ${orderBy} LIMIT ? OFFSET ?`, [
    ...args,
    perPage,
    (current - 1) * perPage,
  ]);
  return { rows, total, page: current, pages };
}

export async function listProducts({ service, includeInactive = false, limit } = {}) {
  const { sql, args } = buildWhere({ service, includeInactive });
  return query(`SELECT * FROM products ${sql} ORDER BY service, price ${limit ? 'LIMIT ?' : ''}`, limit ? [...args, limit] : args);
}

export async function listNewestProducts(limit = 4) {
  return query('SELECT * FROM products WHERE active = 1 ORDER BY created_at DESC, id DESC LIMIT ?', [limit]);
}

/** Jumlah produk aktif per kategori (untuk menu dan sidebar). */
export async function categoryCounts() {
  const rows = await query('SELECT service, COUNT(*) AS n FROM products WHERE active = 1 GROUP BY service');
  return Object.fromEntries(rows.map((r) => [r.service, Number(r.n)]));
}

export async function getProductBySlug(slug) {
  return queryOne('SELECT * FROM products WHERE slug = ?', [slug]);
}

export async function getProductById(id) {
  return queryOne('SELECT * FROM products WHERE id = ?', [id]);
}

export async function getOrderWithItems(id) {
  const order = await queryOne(
    `SELECT o.*, u.name AS customer_name, u.email AS customer_email
     FROM orders o JOIN users u ON u.id = o.user_id WHERE o.id = ?`,
    [id]
  );
  if (!order) return null;
  const items = await query('SELECT * FROM order_items WHERE order_id = ? ORDER BY id', [id]);
  return { ...order, items };
}
