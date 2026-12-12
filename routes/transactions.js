const router = require('express').Router();
const db = require('../db');

const SELECT = `SELECT t.*, c.name AS category, c.type
  FROM transactions t JOIN categories c ON c.id = t.category_id`;

// новый фильтр = одна новая строка здесь
const FILTERS = {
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
function validate({ amount, category_id, date }) {
  if (!Number.isFinite(amount) || amount <= 0) return 'Сумма должна быть числом больше 0';
  const found = Number.isInteger(category_id)
    && db.prepare('SELECT id FROM categories WHERE id = ?').get(category_id);
  if (!found) return 'Такой категории нет';
  if (!isDate(date)) return 'Дата должна быть в формате ГГГГ-ММ-ДД';
  return null;
}

const findById = (id) => db.prepare(`${SELECT} WHERE t.id = ?`).get(id);

router.get('/', (req, res) => {
  try {
    const keys = Object.keys(FILTERS).filter((key) => req.query[key]);
    const where = keys.length ? ` WHERE ${keys.map((key) => FILTERS[key]).join(' AND ')}` : '';
    const values = keys.map((key) => String(req.query[key]));
    res.json(db.prepare(`${SELECT}${where} ORDER BY t.date DESC, t.id DESC`).all(...values));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', (req, res) => {
  try {
    const body = req.body ?? {};
    const message = validate(body);
    if (message) return res.status(400).json({ error: message });
    const info = db.prepare('INSERT INTO transactions (amount, category_id, date, comment) VALUES (?, ?, ?, ?)')
      .run(body.amount, body.category_id, body.date, String(body.comment ?? ''));
    res.status(201).json(findById(info.lastInsertRowid));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/:id', (req, res) => {
  try {
    if (!findById(req.params.id)) return res.status(404).json({ error: 'Операция не найдена' });
    const body = req.body ?? {};
    const message = validate(body);
    if (message) return res.status(400).json({ error: message });
    db.prepare('UPDATE transactions SET amount = ?, category_id = ?, date = ?, comment = ? WHERE id = ?')
      .run(body.amount, body.category_id, body.date, String(body.comment ?? ''), req.params.id);
    res.json(findById(req.params.id));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete('/:id', (req, res) => {
  try {
    const info = db.prepare('DELETE FROM transactions WHERE id = ?').run(req.params.id);
    if (info.changes === 0) return res.status(404).json({ error: 'Операция не найдена' });
    res.json({ id: Number(req.params.id) });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
