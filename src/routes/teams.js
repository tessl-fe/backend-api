const express = require('express');
const db = require('../db');
const router = express.Router();
router.get('/', async (req, res) => {
  const result = await db.query('SELECT t.*, COUNT(tm.user_id) as member_count FROM teams t LEFT JOIN team_members tm ON t.id = tm.team_id GROUP BY t.id ORDER BY t.name');
  res.json(result.rows);
});
module.exports = { teamsRouter: router };
