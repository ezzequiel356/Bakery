// Lista de productos (para el <select>)
const express = require('express');
const router = express.Router();
const { pool } = require('./db');

router.get('/products', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM producto ORDER BY nombre');
    res.json(rows);
  } catch (e) {
    res.status(500).json({ error: 'No se pudieron obtener productos' });
  }
});

module.exports = router;
