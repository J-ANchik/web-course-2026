import db from '@/lib/db';

export const SELECT = `SELECT t.*, c.name AS category, c.type
  FROM transactions t JOIN categories c ON c.id = t.category_id`;

// новый фильтр = одна новая строка здесь
export const FILTERS = {
  category_id: 't.category_id = ?',
  type: 'c.type = ?',
  from: 't.date >= ?',
  to: 't.date <= ?',
};

function isDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

// возвращает текст ошибки или null, если всё в порядке
export function validate({ amount, category_id, date }) {
  if (!Number.isFinite(amount) || amount <= 0) return 'Сумма должна быть числом больше 0';
  const found = Number.isInteger(category_id)
    && db.prepare('SELECT id FROM categories WHERE id = ?').get(category_id);
  if (!found) return 'Такой категории нет';
  if (!isDate(date)) return 'Дата должна быть в формате ГГГГ-ММ-ДД';
  return null;
}

export const findById = (id) => db.prepare(`${SELECT} WHERE t.id = ?`).get(id);
