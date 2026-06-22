const express = require('express');
const router = express.Router();
router.get('/', async (req, res) => {
  res.json({ activeUsers: 42, tasksCompleted: 318, teamVelocity: 87 });
});
module.exports = router;
