// client/src/pages/Pedidos.jsx
import React, { useEffect, useState } from 'react';
import '../styles/Pedidos.css';

const API_BASE = 'http://localhost:3000/api';

export default function Pedidos({ user }) {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    cliente_nombre: '',
    id_producto: '',
    cantidad: 1,
    precio: '' // si queda vacío, usa el precio del producto
  });

  useEffect(() => {
  let cancelado = false;

  async function cargarProductos() {
    try {
      const res = await fetch(`${API_BASE}/products`, { mode: 'cors', cache: 'no-store' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const prods = await res.json();
      console.log('Productos:', prods);
      if (!cancelado) setProducts(prods);
    } catch (err) {
      console.error('Error cargando productos:', err);
      // opcional: setear un estado de error en vez de alert
    }
  }

  async function cargarPedidos() {
      try {
      const res = await fetch(`${API_BASE}/orders`, { mode: 'cors', cache: 'no-store' });
      if (!res.ok) {
        const errText = await res.text();          
        throw new Error(`HTTP ${res.status}: ${errText}`);
      }
      const ords = await res.json();
      setOrders(ords);
      } catch (err) {
      console.error('No pude cargar pedidos (pero productos sí):', err);
      } finally {
      setLoading(false);
      }
}

  cargarProductos();
  cargarPedidos();

  return () => { cancelado = true; };
}, []);


  function onChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    try {
      // 1) Crear cliente "al vuelo"
      const clienteNuevo = {
        nombre: form.cliente_nombre,
        apellido: '',
        telefono: '',
        email: '',
        direccion: ''
      };

      const resCliente = await fetch(`${API_BASE}/clients`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(clienteNuevo)
      });
      if (!resCliente.ok) throw new Error('Error al crear cliente');
      const dataCliente = await resCliente.json(); // { id_cliente }

      // 2) Preparar pedido (si no hay precio, usar el del producto)
      const prodSel = products.find(p => p.id_producto == form.id_producto);
      const precioFinal =
        form.precio === '' ? Number(prodSel?.precio || 0) : Number(form.precio);

      const pedido = {
        id_cliente: dataCliente.id_cliente,
        id_user: user.id_user,   // viene del login
        id_state: 1,             // 1 = Pendiente
        items: [
          {
            id_producto: Number(form.id_producto),
            cantidad: Number(form.cantidad),
            precio: precioFinal
          }
        ]
      };

      // 3) Crear pedido
      const resPedido = await fetch(`${API_BASE}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(pedido)
      });
      if (!resPedido.ok) throw new Error('Error al crear pedido');

      // 4) Refrescar lista y limpiar form
      const ords = await (await fetch(`${API_BASE}/orders`)).json();
      setOrders(ords);
      setForm({ cliente_nombre: '', id_producto: '', cantidad: 1, precio: '' });
      alert('Pedido agregado con éxito');
    } catch (err) {
      console.error(err);
      alert('No se pudo guardar el pedido');
    }
  }

  if (loading) return <p style={{ padding: '1rem' }}>Cargando…</p>;

  return (
    <div className="pedidos-page" style={{ padding: '1rem' }}>
      <h2>Pedidos</h2>

      {/* FORMULARIO */}
      <form onSubmit={onSubmit} className="pedido-form">
        <label>
          Cliente
          <input
            type="text"
            name="cliente_nombre"
            placeholder="Nombre del cliente"
            value={form.cliente_nombre}
            onChange={onChange}
            required
          />
        </label>

        <label>
          Producto
          <select
            name="id_producto"
            value={form.id_producto}
            onChange={onChange}
            required
          >
            <option value="">Seleccionar producto</option>
            {products.map(p => (
              <option key={p.id_producto} value={p.id_producto}>
                {p.nombre} (${p.precio})
              </option>
            ))}
          </select>
        </label>

        <label>
          Cantidad
          <input
            type="number"
            name="cantidad"
            min="1"
            value={form.cantidad}
            onChange={onChange}
            required
          />
        </label>

        <label>
          Precio (opcional)
          <input
            type="number"
            step="0.01"
            name="precio"
            value={form.precio}
            onChange={onChange}
            placeholder="Si lo dejás vacío, usa el del producto"
          />
        </label>

        <button type="submit">Guardar pedido</button>
      </form>

      {/* LISTADO */}
      <div style={{ marginTop: '1.5rem' }}>
        <h3>Últimos pedidos</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={{ borderBottom: '1px solid #ddd', textAlign: 'left' }}>
                ID
              </th>
              <th style={{ borderBottom: '1px solid #ddd', textAlign: 'left' }}>
                Cliente
              </th>
              <th style={{ borderBottom: '1px solid #ddd', textAlign: 'left' }}>
                Usuario
              </th>
              <th style={{ borderBottom: '1px solid #ddd', textAlign: 'left' }}>
                Estado
              </th>
              <th style={{ borderBottom: '1px solid #ddd', textAlign: 'left' }}>
                Fecha
              </th>
            </tr>
          </thead>
          <tbody>
            {orders.map(o => (
              <tr key={o.id_pedido}>
                <td style={{ padding: '4px 0' }}>{o.id_pedido}</td>
                <td>{o.cliente}</td>
                <td>{o.usuario}</td>
                <td>{o.estado}</td>
                <td>{new Date(o.fechapedido).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
