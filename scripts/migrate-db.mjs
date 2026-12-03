#!/usr/bin/env node
/**
 * Brings an existing database up to the current Prisma schema without data loss.
 * Additive only (new nullable/defaulted columns and indexes), and safe to run
 * any number of times.
 *
 *   Turso (production): TURSO_DATABASE_URL + TURSO_AUTH_TOKEN set  → migrates Turso
 *   Local SQLite:       DATABASE_URL="file:./dev.db" (relative to prisma/) → migrates the file
 *
 * Usage: npm run db:migrate
 */
import { createClient } from '@libsql/client';
import fs from 'node:fs';
import path from 'node:path';

try { process.loadEnvFile?.('.env'); } catch { /* no .env file: rely on the environment */ }

function target() {
  if (process.env.TURSO_DATABASE_URL && process.env.TURSO_AUTH_TOKEN) {
    return { url: process.env.TURSO_DATABASE_URL, authToken: process.env.TURSO_AUTH_TOKEN, label: 'Turso' };
  }
  const dbUrl = process.env.DATABASE_URL;
  if (dbUrl?.startsWith('file:')) {
    // Prisma resolves relative SQLite paths from the schema folder.
    const file = path.resolve('prisma', dbUrl.slice('file:'.length));
    if (!fs.existsSync(file)) return null;
    return { url: `file:${file}`, label: `SQLite ${path.relative(process.cwd(), file)}` };
  }
  return null;
}

const COLUMNS = [
  ['Enquiry', 'type', `TEXT NOT NULL DEFAULT 'CONTACT'`],
  ['Appointment', 'timeSlot', 'TEXT'],
  ['Appointment', 'notes', 'TEXT'],
  ['Appointment', 'adminNotes', 'TEXT'],
  ['Appointment', 'updatedAt', 'DATETIME'],
];

const INDEXES = [
  'CREATE INDEX IF NOT EXISTS "Enquiry_createdAt_idx" ON "Enquiry"("createdAt")',
  'CREATE INDEX IF NOT EXISTS "Appointment_createdAt_idx" ON "Appointment"("createdAt")',
  'CREATE INDEX IF NOT EXISTS "Appointment_date_idx" ON "Appointment"("date")',
];

// Rows written before the `type` column existed are recognised by their message prefix.
const BACKFILL = [
  `UPDATE "Enquiry" SET "type" = 'REPORT_REQUEST' WHERE "type" = 'CONTACT' AND "message" LIKE '[Report request]%'`,
  `UPDATE "Enquiry" SET "type" = 'NEWSLETTER' WHERE "type" = 'CONTACT' AND "message" LIKE '[Newsletter]%'`,
];

const t = target();
if (!t) {
  console.log('migrate-db: no database configured (set TURSO_* or DATABASE_URL); nothing to do.');
  process.exit(0);
}

const db = createClient({ url: t.url, authToken: t.authToken });
console.log(`migrate-db: ${t.label}`);

for (const [table, column, type] of COLUMNS) {
  const info = await db.execute(`PRAGMA table_info("${table}")`);
  if (info.rows.length === 0) {
    console.error(`  table ${table} does not exist; create the schema first (npx prisma db push)`);
    process.exit(1);
  }
  if (info.rows.some((r) => r.name === column)) {
    console.log(`  ${table}.${column} already exists`);
    continue;
  }
  await db.execute(`ALTER TABLE "${table}" ADD COLUMN "${column}" ${type}`);
  console.log(`  added ${table}.${column}`);
}
for (const sql of INDEXES) await db.execute(sql);
for (const sql of BACKFILL) {
  const r = await db.execute(sql);
  if (r.rowsAffected) console.log(`  backfilled ${r.rowsAffected} enquiry type(s)`);
}

// Older appointments: derive the slot from the stored start hour (IST = UTC+5:30).
const appts = await db.execute(`SELECT "id", "date" FROM "Appointment" WHERE "timeSlot" IS NULL`);
const SLOT_BY_IST_HOUR = { 7: 'morning', 12: 'afternoon', 17: 'evening' };
let filled = 0;
for (const row of appts.rows) {
  const raw = row.date;
  const ms = typeof raw === 'number' ? raw : Date.parse(String(raw));
  if (Number.isNaN(ms)) continue;
  const istHour = new Date(ms + 5.5 * 3600 * 1000).getUTCHours();
  const slot = SLOT_BY_IST_HOUR[istHour];
  if (!slot) continue;
  await db.execute({ sql: `UPDATE "Appointment" SET "timeSlot" = ? WHERE "id" = ?`, args: [slot, row.id] });
  filled++;
}
if (filled) console.log(`  derived time slot for ${filled} older appointment(s)`);

// Legacy appointment notes were saved as enquiries; they stay there (nothing is moved or deleted).
console.log('migrate-db: done');
