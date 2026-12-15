import db from '@/lib/db';
import { validate, findById } from '@/lib/transactions';
import { handle, fail } from '@/lib/http';

const notFound = () => fail('Операция не найдена', 404);

export const GET = handle(async (request, { params }) => {
  const item = findById((await params).id);
  return item ? Response.json(item) : notFound();
});

export const PUT = handle(async (request, { params }) => {
  const { id } = await params;
  if (!findById(id)) return notFound();
  const body = (await request.json()) ?? {};
  const message = validate(body);
  if (message) return fail(message, 400);
  db.prepare('UPDATE transactions SET amount = ?, category_id = ?, date = ?, comment = ? WHERE id = ?')
    .run(body.amount, body.category_id, body.date, String(body.comment ?? ''), id);
  return Response.json(findById(id));
});

export const DELETE = handle(async (request, { params }) => {
  const { id } = await params;
  const info = db.prepare('DELETE FROM transactions WHERE id = ?').run(id);
  return info.changes ? Response.json({ id: Number(id) }) : notFound();
});
