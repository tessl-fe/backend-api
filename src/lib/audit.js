const db = require('../db');
async function logAction(userId, action, targetType, targetId, metadata) {
  await db.query(
    'INSERT INTO audit_log (user_id, action, target_type, target_id, metadata) VALUES ($1, $2, $3, $4, $5)',
    [userId, action, targetType || null, targetId || null, JSON.stringify(metadata || {})]
  );
}
module.exports = { logAction };
