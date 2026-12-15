import db from '@/lib/db';
import { handle, fail } from '@/lib/http';

export const dynamic = 'force-dynamic';

export const GET = handle(() => Response.json(db.prepare('SELECT * FROM categories ORDER BY name').all()));

export const POST = handle(async (request) => {
  const { name, type } = (await request.json()) ?? {};
  if (typeof name !== 'string' || !name.trim() || !['income', 'expense'].includes(type)) {
    return fail('Нужны name и type (income или expense)', 400);
  }
  const info = db.prepare('INSERT INTO categories (name, type) VALUES (?, ?)').run(name.trim(), type);
  return Response.json({ id: info.lastInsertRowid, name: name.trim(), type }, { status: 201 });
});
