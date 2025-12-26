
const express = require('express');
const router = express.Router();
const db = require('../config/db');

router.get('/:userId', (req, res) => {
  db.query(
    "SELECT * FROM tbl_notifications WHERE user_id=? ORDER BY created_at DESC",
    [req.params.userId],
    (err, rows) => res.json(rows)
  );
});

module.exports = router;
