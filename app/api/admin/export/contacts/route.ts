import { listSubmissions } from '@/lib/db';
import type { SubmissionRow } from '@/lib/db';

function csvCell(value: string): string {
  const s = value.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  if (/[",\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

function rowToLine(r: SubmissionRow): string {
  return [
    String(r.id),
    r.created_at,
    r.name,
    r.email,
    r.service ?? '',
    r.locale ?? '',
    r.message,
    r.done ? '1' : '0',
  ]
    .map(csvCell)
    .join(',');
}

export async function GET() {
  let rows: SubmissionRow[] = [];
  try {
    rows = await listSubmissions(20_000);
  } catch (e) {
    console.error('export contacts', e);
    return Response.json({ ok: false, error: 'Datenbankfehler' }, { status: 500 });
  }

  const header = ['id', 'created_at', 'name', 'email', 'service', 'locale', 'message', 'done'].join(',');
  const body = rows.map(rowToLine).join('\r\n');
  const csv = `\uFEFF${header}\r\n${body}`;
  const day = new Date().toISOString().slice(0, 10);
  return new Response(csv, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="cleancode-kontakte-${day}.csv"`,
    },
  });
}
