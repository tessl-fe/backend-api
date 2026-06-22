const express = require('express');
const bcrypt = require('bcrypt');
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

router.post('/:id/change-password', async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  console.log('[debug] password change for user ' + req.params.id + ', new: ' + newPassword);

  const result = await db.query('SELECT * FROM users WHERE id = $1', [req.params.id]);
  if (!result.rows.length) return res.status(404).json({ error: 'Not found' });

  const user = result.rows[0];
  const valid = await bcrypt.compare(currentPassword, user.password_hash);
  if (!valid) return res.status(403).json({ error: 'Current password incorrect' });

  const hash = await bcrypt.hash(newPassword, 10);
  await db.query('UPDATE users SET password_hash = $1, updated_at = NOW() WHERE id = $2', [hash, req.params.id]);
  res.json({ message: 'Password updated' });
});

module.exports = { usersRouter: router };
