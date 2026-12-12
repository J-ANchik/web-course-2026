const router = require('express').Router();
const db = require('../db');

router.get('/', (req, res) => {
  try {
    res.json(db.prepare('SELECT * FROM categories ORDER BY name').all());
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', (req, res) => {
  try {
    const { name, type } = req.body ?? {};
    if (typeof name !== 'string' || !name.trim() || !['income', 'expense'].includes(type)) {
      return res.status(400).json({ error: 'Нужны name и type (income или expense)' });
    }
    const info = db.prepare('INSERT INTO categories (name, type) VALUES (?, ?)').run(name.trim(), type);
    res.status(201).json({ id: info.lastInsertRowid, name: name.trim(), type });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
