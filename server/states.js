const express = require('express');
const router = express.Router();
const { pool } = require('./db');

router.get('/states', async (_req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM state ORDER BY id_state');
    res.json(rows);
  } catch (e) {
    res.status(500).json({ error: 'No se pudieron obtener estados' });
  }
});

module.exports = router;
