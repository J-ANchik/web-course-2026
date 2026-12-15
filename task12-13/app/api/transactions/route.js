import db from '@/lib/db';
import { SELECT, FILTERS, validate, findById } from '@/lib/transactions';
import { handle, fail } from '@/lib/http';

export const GET = handle((request) => {
  const { searchParams } = new URL(request.url);
  const keys = Object.keys(FILTERS).filter((key) => searchParams.get(key));
  const where = keys.length ? ` WHERE ${keys.map((key) => FILTERS[key]).join(' AND ')}` : '';
  const values = keys.map((key) => searchParams.get(key));
  return Response.json(db.prepare(`${SELECT}${where} ORDER BY t.date DESC, t.id DESC`).all(...values));
});

export const POST = handle(async (request) => {
  const body = (await request.json()) ?? {};
  const message = validate(body);
  if (message) return fail(message, 400);
  const info = db.prepare('INSERT INTO transactions (amount, category_id, date, comment) VALUES (?, ?, ?, ?)')
    .run(body.amount, body.category_id, body.date, String(body.comment ?? ''));
  return Response.json(findById(info.lastInsertRowid), { status: 201 });
});
