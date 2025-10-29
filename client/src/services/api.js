// src/services/api.js

const BASE_URL = 'http://localhost:3001/api'; // tu backend Express

// -----------------------------
// LOGIN
// -----------------------------
export async function login(username, pin) {
  const res = await fetch(`${BASE_URL}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, pin })
  });
  if (!res.ok) throw new Error('Error en login');
  return await res.json();
}

// -----------------------------
// PRODUCTOS
// -----------------------------
export async function getProducts() {
  const res = await fetch(`${BASE_URL}/products`);
  if (!res.ok) throw new Error('Error al traer productos');
  return await res.json();
}

// -----------------------------
// CLIENTES
// -----------------------------
export async function getClients() {
  const res = await fetch(`${BASE_URL}/clients`);
  if (!res.ok) throw new Error('Error al traer clientes');
  return await res.json();
}

// -----------------------------
// PEDIDOS
// -----------------------------
export async function createOrder(payload) {
  const res = await fetch(`${BASE_URL}/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error('Error al crear pedido');
  return await res.json();
}

export async function getOrders() {
  const res = await fetch(`${BASE_URL}/orders`);
  if (!res.ok) throw new Error('Error al traer pedidos');
  return await res.json();
}

export async function updateOrderState(id_pedido, id_state) {
  const res = await fetch(`${BASE_URL}/orders/${id_pedido}/state`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id_state })
  });
  if (!res.ok) throw new Error('Error al actualizar estado');
  return await res.json();
}
