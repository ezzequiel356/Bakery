// server/authController.js (TEMPORAL sin DB)
const login = async (req, res) => {
  const { username, pin } = req.body;
  if (!username || !pin) return res.status(400).json({ message: 'Falta username o pin' });

  // Aceptamos solo maria:1234 como prueba
  if (username === 'maria' && pin === '1234' || username === 'juan' && pin === '4321') {
    return res.json({ message: 'Login exitoso', user: { id: 1, username: 'maria', email: 'maria@bakery.local' } });
  }
  return res.status(401).json({ message: 'Credenciales inválidas' });
};

const listUsers = async (_req, res) => {
  // Simulamos lista de empleados
  res.json([
    { id: 1, username: 'maria', email: 'maria@bakery.local' },
    { id: 2, username: 'juan',  email: 'juan@bakery.local'  }
  ]);
};

module.exports = { login, listUsers };
