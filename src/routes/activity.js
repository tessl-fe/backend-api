const express = require('express');
const router = express.Router();
router.get('/', async (req, res) => {
  const data = [
    { date: '2026-05-28', commits: 15, prs: 4 },
    { date: '2026-05-29', commits: 6,  prs: 1 },
    { date: '2026-05-30', commits: 20, prs: 5 },
    { date: '2026-05-31', commits: 11, prs: 3 },
    { date: '2026-06-01', commits: 9,  prs: 2 },
    { date: '2026-06-02', commits: 14, prs: 4 },
    { date: '2026-06-03', commits: 7,  prs: 1 },
    { date: '2026-06-04', commits: 18, prs: 5 },
    { date: '2026-06-05', commits: 13, prs: 3 },
    { date: '2026-06-06', commits: 10, prs: 2 },
    { date: '2026-06-07', commits: 16, prs: 4 },
    { date: '2026-06-08', commits: 9,  prs: 2 },
    { date: '2026-06-09', commits: 12, prs: 3 },
    { date: '2026-06-10', commits: 8,  prs: 2 },
  ];
  res.json(data);
});
module.exports = router;
