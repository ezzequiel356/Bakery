// Crear pedido + listar pedidos + cambiar estado
const express = require('express');
const router = express.Router();
const { pool } = require('./db');

// Crear pedido con detalles (transacción)
// body: { id_cliente, id_user, id_state, items:[{id_producto,cantidad,precio}] }
router.post('/orders', async (req, res) => {
  const conn = await pool.getConnection();
  try {
    const { id_cliente, id_user, id_state, items } = req.body || {};
    if (!id_cliente || !id_user || !id_state || !Array.isArray(items) || items.length === 0) {
      conn.release();
      return res.status(400).json({ error: 'Datos incompletos' });
    }

    await conn.beginTransaction();

    // 1) Pedido
    const [rp] = await conn.query(
      'INSERT INTO pedidos (id_cliente, id_user, id_state) VALUES (?,?,?)',
      [id_cliente, id_user, id_state]
    );
    const id_pedido = rp.insertId;

    // 2) Detalles + actualizar stock
    for (const it of items) {
      await conn.query(
        'INSERT INTO detalles_producto (id_producto, id_pedido, cantidad, precio) VALUES (?,?,?,?)',
        [it.id_producto, id_pedido, it.cantidad, it.precio]
      );
      await conn.query(
        'UPDATE producto SET stock = stock - ? WHERE id_producto = ?',
        [it.cantidad, it.id_producto]
      );
    }

    await conn.commit();
    res.json({ id_pedido });
  } catch (e) {
    await conn.rollback();
    res.status(500).json({ error: 'No se pudo crear el pedido' });
  } finally {
    conn.release();
  }
});

// Listar pedidos (encabezado)
router.get('/orders', async (_req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT p.id_pedido,
             c.nombre   AS cliente,
             u.username AS usuario,
             s.name     AS estado,
             p.fechapedido
      FROM pedidos p
      JOIN clientes c ON c.id_cliente = p.id_cliente
      JOIN users    u ON u.id    = p.id
      JOIN state    s ON s.id_state   = p.id_state
      ORDER BY p.id_pedido DESC
    `);
    res.json(rows);
  } catch (e) {
    console.error('GET /orders error:', e);
    res.status(500).json([]);
  }
});

// Cambiar estado del pedido
// body: { id_state }
router.patch('/orders/:id/state', async (req, res) => {
  try {
    const { id } = req.params;
    const { id_state } = req.body || {};
    if (!id_state) return res.status(400).json({ error: 'Falta id_state' });

    await pool.query('UPDATE pedidos SET id_state=? WHERE id_pedido=?', [id_state, id]);
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: 'No se pudo actualizar el estado' });
  }
});

module.exports = router;
