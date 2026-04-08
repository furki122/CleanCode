import { mkdir } from 'fs/promises';
import path from 'path';
import { pathToFileURL } from 'url';
import { createClient, type Client } from '@libsql/client';
import { hashAdminPassword, normalizeAdminUsername } from '@/lib/admin-password';

let client: Client | null = null;
let schemaReady: Promise<void> | null = null;

function dbUrl(): string {
  if (process.env.TURSO_DATABASE_URL) {
    return process.env.TURSO_DATABASE_URL;
  }
  // Windows: backslashes in `file:` URLs break libsql; use file:// URL from Node.
  const filePath = path.join(process.cwd(), 'data', 'admin.db');
  return pathToFileURL(filePath).href;
}

async function ensureSchema(db: Client): Promise<void> {
  await db.execute(`
    CREATE TABLE IF NOT EXISTS submissions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      created_at TEXT NOT NULL,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      service TEXT,
      message TEXT NOT NULL,
      locale TEXT,
      done INTEGER NOT NULL DEFAULT 0
    )
  `);
  try {
    await db.execute(`ALTER TABLE submissions ADD COLUMN done INTEGER NOT NULL DEFAULT 0`);
  } catch {
    /* Spalte existiert bereits */
  }
  await db.execute(`
    CREATE TABLE IF NOT EXISTS visit_day (
      day TEXT PRIMARY KEY,
      count INTEGER NOT NULL DEFAULT 0
    )
  `);
  await db.execute(`
    CREATE TABLE IF NOT EXISTS site_settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    )
  `);
  await db.execute(`
    CREATE TABLE IF NOT EXISTS admin_users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      created_at TEXT NOT NULL
    )
  `);
  await ensureAdminBootstrap(db);
}

async function ensureAdminBootstrap(db: Client): Promise<void> {
  const cnt = await db.execute({ sql: `SELECT COUNT(*) AS c FROM admin_users`, args: [] });
  const n = Number((cnt.rows[0] as { c?: number })?.c ?? 0);
  if (n > 0) return;
  const pw = process.env.ADMIN_PASSWORD?.trim() ?? '';
  const rawName = (process.env.ADMIN_USERNAME || 'admin').trim();
  let un = normalizeAdminUsername(rawName || 'admin');
  if (!un) un = 'admin';
  if (pw.length < 8) {
    if (process.env.NODE_ENV === 'production') {
      console.error(
        'admin_users ist leer und ADMIN_PASSWORD fehlt oder ist kürzer als 8 Zeichen — kein Login möglich.',
      );
    }
    return;
  }
  const hash = hashAdminPassword(pw);
  await db.execute({
    sql: `INSERT INTO admin_users (username, password_hash, created_at) VALUES (?, ?, ?)`,
    args: [un, hash, new Date().toISOString()],
  });
}

export async function getDb(): Promise<Client> {
  if (!client) {
    if (!process.env.TURSO_DATABASE_URL) {
      await mkdir(path.join(process.cwd(), 'data'), { recursive: true });
    }
    client = createClient({
      url: dbUrl(),
      authToken: process.env.TURSO_AUTH_TOKEN,
    });
  }
  if (!schemaReady) {
    schemaReady = ensureSchema(client);
  }
  await schemaReady;
  return client;
}

export async function insertSubmission(row: {
  name: string;
  email: string;
  service: string;
  message: string;
  locale: string;
}): Promise<void> {
  const db = await getDb();
  await db.execute({
    sql: `INSERT INTO submissions (created_at, name, email, service, message, locale)
          VALUES (?, ?, ?, ?, ?, ?)`,
    args: [new Date().toISOString(), row.name, row.email, row.service, row.message, row.locale],
  });
}

export type SubmissionRow = {
  id: number;
  created_at: string;
  name: string;
  email: string;
  service: string;
  message: string;
  locale: string;
  done: boolean;
};

export async function listSubmissions(limit = 100): Promise<SubmissionRow[]> {
  const db = await getDb();
  const res = await db.execute({
    sql: `SELECT id, created_at, name, email, service, message, locale,
                 COALESCE(done, 0) AS done
          FROM submissions ORDER BY id DESC LIMIT ?`,
    args: [limit],
  });
  return res.rows.map((r) => ({
    id: Number(r.id),
    created_at: String(r.created_at),
    name: String(r.name),
    email: String(r.email),
    service: String(r.service ?? ''),
    message: String(r.message),
    locale: String(r.locale ?? ''),
    done: Number(r.done) === 1,
  }));
}

export async function setSubmissionDone(id: number, done: boolean): Promise<boolean> {
  const db = await getDb();
  const res = await db.execute({
    sql: `UPDATE submissions SET done = ? WHERE id = ?`,
    args: [done ? 1 : 0, id],
  });
  return (res.rowsAffected ?? 0) > 0;
}

export async function deleteSubmission(id: number): Promise<boolean> {
  const db = await getDb();
  const res = await db.execute({
    sql: `DELETE FROM submissions WHERE id = ?`,
    args: [id],
  });
  return (res.rowsAffected ?? 0) > 0;
}

export async function getSetting(key: string): Promise<string | null> {
  const db = await getDb();
  const res = await db.execute({
    sql: `SELECT value FROM site_settings WHERE key = ?`,
    args: [key],
  });
  const row = res.rows[0];
  if (!row) return null;
  return String(row.value);
}

export async function setSetting(key: string, value: string): Promise<void> {
  const db = await getDb();
  await db.execute({
    sql: `INSERT INTO site_settings (key, value) VALUES (?, ?)
          ON CONFLICT(key) DO UPDATE SET value = excluded.value`,
    args: [key, value],
  });
}

export async function incrementVisitCount(): Promise<void> {
  const day = new Date().toISOString().slice(0, 10);
  const db = await getDb();
  await db.execute({
    sql: `INSERT INTO visit_day (day, count) VALUES (?, 1)
          ON CONFLICT(day) DO UPDATE SET count = count + 1`,
    args: [day],
  });
}

export type AdminUserListRow = { id: number; username: string; created_at: string };

export async function listAdminUsers(): Promise<AdminUserListRow[]> {
  const db = await getDb();
  const res = await db.execute({
    sql: `SELECT id, username, created_at FROM admin_users ORDER BY id ASC`,
    args: [],
  });
  return res.rows.map((r) => ({
    id: Number(r.id),
    username: String(r.username),
    created_at: String(r.created_at),
  }));
}

export async function adminUserCount(): Promise<number> {
  const db = await getDb();
  const res = await db.execute({ sql: `SELECT COUNT(*) AS c FROM admin_users`, args: [] });
  return Number((res.rows[0] as { c?: number })?.c ?? 0);
}

export async function findAdminForLogin(
  username: string,
): Promise<{ id: number; username: string; password_hash: string } | null> {
  const db = await getDb();
  const u = normalizeAdminUsername(username);
  if (!u) return null;
  const res = await db.execute({
    sql: `SELECT id, username, password_hash FROM admin_users WHERE username = ?`,
    args: [u],
  });
  const row = res.rows[0];
  if (!row) return null;
  return {
    id: Number(row.id),
    username: String(row.username),
    password_hash: String(row.password_hash),
  };
}

export async function createAdminUser(
  username: string,
  plainPassword: string,
): Promise<{ ok: true; id: number } | { ok: false; error: string }> {
  const u = normalizeAdminUsername(username);
  if (!u) return { ok: false, error: 'invalid_username' };
  if (plainPassword.length < 8) return { ok: false, error: 'weak_password' };
  const db = await getDb();
  const hash = hashAdminPassword(plainPassword);
  try {
    await db.execute({
      sql: `INSERT INTO admin_users (username, password_hash, created_at) VALUES (?, ?, ?)`,
      args: [u, hash, new Date().toISOString()],
    });
    const idRes = await db.execute({
      sql: `SELECT last_insert_rowid() AS id`,
      args: [],
    });
    const id = Number((idRes.rows[0] as { id?: number })?.id ?? 0);
    return { ok: true, id };
  } catch {
    return { ok: false, error: 'duplicate' };
  }
}

export async function deleteAdminUser(id: number): Promise<{ ok: boolean; error?: string }> {
  const db = await getDb();
  const c = await db.execute({ sql: `SELECT COUNT(*) AS c FROM admin_users`, args: [] });
  if (Number((c.rows[0] as { c?: number })?.c ?? 0) <= 1) {
    return { ok: false, error: 'last_user' };
  }
  const res = await db.execute({ sql: `DELETE FROM admin_users WHERE id = ?`, args: [id] });
  if ((res.rowsAffected ?? 0) < 1) return { ok: false, error: 'not_found' };
  return { ok: true };
}

export async function getAdminStats(): Promise<{
  submissionsTotal: number;
  submissionsRecent: number;
  visitsToday: number;
  visitsTotal: number;
  visitsByDay: { day: string; count: number }[];
}> {
  const db = await getDb();
  const today = new Date().toISOString().slice(0, 10);

  const totalSub = await db.execute({ sql: `SELECT COUNT(*) AS c FROM submissions`, args: [] });
  const recentSub = await db.execute({
    sql: `SELECT COUNT(*) AS c FROM submissions WHERE created_at >= ?`,
    args: [new Date(Date.now() - 7 * 864e5).toISOString()],
  });

  const visitToday = await db.execute({
    sql: `SELECT count FROM visit_day WHERE day = ?`,
    args: [today],
  });
  const visitSum = await db.execute({ sql: `SELECT COALESCE(SUM(count), 0) AS c FROM visit_day`, args: [] });

  const series = await db.execute({
    sql: `SELECT day, count FROM visit_day ORDER BY day DESC LIMIT 30`,
    args: [],
  });

  return {
    submissionsTotal: Number((totalSub.rows[0] as { c?: number })?.c ?? 0),
    submissionsRecent: Number((recentSub.rows[0] as { c?: number })?.c ?? 0),
    visitsToday: Number((visitToday.rows[0] as { count?: number })?.count ?? 0),
    visitsTotal: Number((visitSum.rows[0] as { c?: number })?.c ?? 0),
    visitsByDay: series.rows.map((r) => ({
      day: String(r.day),
      count: Number(r.count),
    })),
  };
}
