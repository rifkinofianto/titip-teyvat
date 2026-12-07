import crypto from 'node:crypto';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { exec, queryOne } from '@/lib/db';

const COOKIE = 'tt_session';
const MAX_AGE = 60 * 60 * 24 * 7; // 7 hari

const sha = (token) => crypto.createHash('sha256').update(token).digest('hex');

export async function createSession(userId) {
  const token = crypto.randomBytes(32).toString('hex');
  await exec('INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)', [
    sha(token),
    userId,
    Date.now() + MAX_AGE * 1000,
  ]);

  cookies().set(COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.COOKIE_SECURE === 'true',
    path: '/',
    maxAge: MAX_AGE,
  });
}

export async function destroySession() {
  const token = cookies().get(COOKIE)?.value;
  if (token) await exec('DELETE FROM sessions WHERE token_hash = ?', [sha(token)]);
  cookies().delete(COOKIE);
}

export async function getUser() {
  const token = cookies().get(COOKIE)?.value;
  if (!token) return null;
  return queryOne(
    `SELECT u.id, u.name, u.email, u.role
     FROM sessions s JOIN users u ON u.id = s.user_id
     WHERE s.token_hash = ? AND s.expires_at > ?`,
    [sha(token), Date.now()]
  );
}

export async function requireUser(next = '/') {
  const user = await getUser();
  if (!user) redirect(`/masuk?next=${encodeURIComponent(next)}`);
  return user;
}

export async function requireAdmin() {
  const user = await requireUser('/admin');
  if (user.role !== 'admin') redirect('/');
  return user;
}
