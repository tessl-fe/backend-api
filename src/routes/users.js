const express = require('express');
const db = require('../db');
const router = express.Router();
router.get('/', async (req, res) => {
  const result = await db.query('SELECT id, name, email, role, created_at FROM users ORDER BY created_at DESC');
  res.json(result.rows);
});
router.get('/:id', async (req, res) => {
  const result = await db.query('SELECT id, name, email, role, created_at FROM users WHERE id = $1', [req.params.id]);
  if (!result.rows.length) return res.status(404).json({ error: 'Not found' });
  res.json(result.rows[0]);
});
module.exports = { usersRouter: router };
