// Lista y alta de clientes
const express = require('express');
const router = express.Router();
const { pool } = require('./db');

router.get('/clients', async (_req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM clientes ORDER BY nombre');
    res.json(rows);
  } catch (e) {
    res.status(500).json({ error: 'No se pudieron obtener clientes' });
  }
});

router.post('/clients', async (req, res) => {
  try {
    const { nombre, apellido, telefono, email, direccion } = req.body || {};
    const [rta] = await pool.query(
      'INSERT INTO clientes (nombre,apellido,telefono,email,direccion) VALUES (?,?,?,?,?)',
      [nombre, apellido, telefono, email, direccion]
    );
    res.json({ id_cliente: rta.insertId });
  } catch (e) {
    res.status(500).json({ error: 'No se pudo crear el cliente' });
  }
});

module.exports = router;
