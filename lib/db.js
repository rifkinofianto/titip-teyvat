import mysql from 'mysql2/promise';
import { hashPassword } from '@/lib/password';
import { seedProducts } from '@/lib/seed';

/**
 * Koneksi MySQL (juga kompatibel dengan MariaDB).
 * Pengaturan dibaca dari environment variable (lihat .env.example):
 *   DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME, DB_SSL
 * Nilai bawaan cocok untuk XAMPP / Laragon di komputer lokal.
 */
function getConfig() {
  return {
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD ?? '',
    database: process.env.DB_NAME || 'titip_teyvat',
    ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: true } : undefined,
  };
}

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS users (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(190) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'customer',
    created_at BIGINT NOT NULL
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,

  `CREATE TABLE IF NOT EXISTS sessions (
    token_hash CHAR(64) PRIMARY KEY,
    user_id INT UNSIGNED NOT NULL,
    expires_at BIGINT NOT NULL,
    CONSTRAINT fk_sessions_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,

  `CREATE TABLE IF NOT EXISTS products (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    slug VARCHAR(100) NOT NULL UNIQUE,
    service VARCHAR(30) NOT NULL,
    name VARCHAR(120) NOT NULL,
    description TEXT NOT NULL,
    features TEXT NOT NULL,
    price INT UNSIGNED NOT NULL,
    unit VARCHAR(40) NOT NULL DEFAULT 'per paket',
    active TINYINT(1) NOT NULL DEFAULT 1,
    created_at BIGINT NOT NULL
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,

  `CREATE TABLE IF NOT EXISTS orders (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    code VARCHAR(30) NOT NULL UNIQUE,
    user_id INT UNSIGNED NOT NULL,
    status VARCHAR(30) NOT NULL DEFAULT 'menunggu_pembayaran',
    payment_method VARCHAR(20) NOT NULL,
    game_uid VARCHAR(20) NOT NULL,
    game_server VARCHAR(30) NOT NULL,
    nickname VARCHAR(60) NOT NULL DEFAULT '',
    notes TEXT NOT NULL,
    total INT UNSIGNED NOT NULL,
    created_at BIGINT NOT NULL,
    paid_at BIGINT NULL,
    INDEX idx_orders_user (user_id),
    INDEX idx_orders_status (status),
    CONSTRAINT fk_orders_user FOREIGN KEY (user_id) REFERENCES users(id)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,

  `CREATE TABLE IF NOT EXISTS order_items (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    order_id INT UNSIGNED NOT NULL,
    product_id INT UNSIGNED NULL,
    name VARCHAR(120) NOT NULL,
    unit_price INT UNSIGNED NOT NULL,
    qty INT UNSIGNED NOT NULL,
    INDEX idx_items_order (order_id),
    CONSTRAINT fk_items_order FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    CONSTRAINT fk_items_product FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE SET NULL
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,

  `CREATE TABLE IF NOT EXISTS newsletter_subscribers (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(190) NOT NULL UNIQUE,
    created_at BIGINT NOT NULL
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,

  `CREATE TABLE IF NOT EXISTS contact_messages (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(190) NOT NULL,
    message TEXT NOT NULL,
    handled TINYINT(1) NOT NULL DEFAULT 0,
    created_at BIGINT NOT NULL
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
];

const g = globalThis;

async function initialize() {
  const cfg = getConfig();

  // Coba buat database kalau belum ada. Diabaikan bila user tidak punya izin
  // (misalnya pada hosting yang database-nya sudah disiapkan).
  try {
    const { database, ...withoutDb } = cfg;
    const boot = await mysql.createConnection(withoutDb);
    await boot.query(`CREATE DATABASE IF NOT EXISTS \`${database.replace(/`/g, '')}\` CHARACTER SET utf8mb4`);
    await boot.end();
  } catch {
    /* lanjut: kalau database memang belum ada, error akan muncul di langkah berikutnya */
  }

  const pool = mysql.createPool({
    ...cfg,
    waitForConnections: true,
    connectionLimit: 10,
    charset: 'utf8mb4',
  });

  try {
    for (const sql of SCHEMA) await pool.query(sql);

    const now = Date.now();

    const [[{ n: productCount }]] = await pool.query('SELECT COUNT(*) AS n FROM products');
    if (Number(productCount) === 0) {
      for (let i = 0; i < seedProducts.length; i += 1) {
        const p = seedProducts[i];
        await pool.query(
          'INSERT INTO products (slug, service, name, description, features, price, unit, active, created_at) VALUES (?,?,?,?,?,?,?,1,?)',
          [p.slug, p.service, p.name, p.description, p.features, p.price, p.unit, now + i]
        );
      }
    }

    const [[{ n: adminCount }]] = await pool.query("SELECT COUNT(*) AS n FROM users WHERE role = 'admin'");
    if (Number(adminCount) === 0) {
      const email = (process.env.ADMIN_EMAIL || 'admin@titipteyvat.com').toLowerCase();
      const password = process.env.ADMIN_PASSWORD || 'admin12345';
      await pool.query(
        "INSERT IGNORE INTO users (name, email, password_hash, role, created_at) VALUES (?, ?, ?, 'admin', ?)",
        ['Admin Titip Teyvat', email, hashPassword(password), now]
      );
    }
  } catch (err) {
    await pool.end().catch(() => {});
    throw new Error(
      `Tidak bisa memakai database MySQL "${cfg.database}" di ${cfg.host}:${cfg.port} (user: ${cfg.user}). ` +
        `Pastikan MySQL menyala dan pengaturan DB_* di .env.local sudah benar. Detail: ${err.message}`
    );
  }

  return pool;
}

function getPool() {
  if (!g.__ttPool) {
    g.__ttPool = initialize().catch((err) => {
      g.__ttPool = undefined; // izinkan percobaan ulang pada request berikutnya
      throw err;
    });
  }
  return g.__ttPool;
}

/** Menjalankan SELECT dan mengembalikan array baris. */
export async function query(sql, params = []) {
  const pool = await getPool();
  const [rows] = await pool.query(sql, params);
  return rows;
}

/** Menjalankan SELECT dan mengembalikan satu baris (atau null). */
export async function queryOne(sql, params = []) {
  const rows = await query(sql, params);
  return rows[0] ?? null;
}

/** Menjalankan INSERT/UPDATE/DELETE. Hasilnya berisi insertId dan affectedRows. */
export async function exec(sql, params = []) {
  const pool = await getPool();
  const [result] = await pool.query(sql, params);
  return result;
}

/** Menjalankan beberapa perintah sebagai satu transaksi. */
export async function transaction(fn) {
  const pool = await getPool();
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    const out = await fn(conn);
    await conn.commit();
    return out;
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
}
