// server/app.js
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();

const app = express();
app.use(cors({
  origin: 'http://localhost:5173',
  methods: ['GET','POST','PATCH','PUT','DELETE','OPTIONS'],
}));
app.use(express.json());

// Salud
app.get('/api/ping', (_req, res) => res.json({ ok: true, ts: Date.now() }));

// Rutas
app.post('/api/login', (req, res, next) => {
  // si llegamos acá, la ruta existe; dejamos que siga a las rutas reales
  console.log('DEBUG: llegó al app.post /api/login directo');
  next();
});

const authRoutes = require('./auth');
const productsRoutes = require('./products');  
const clientsRoutes  = require('./clients');   
const statesRoutes   = require('./states');    
const ordersRoutes   = require('./orders');    


app.use('/api', authRoutes);
app.use('/api', productsRoutes);
app.use('/api', clientsRoutes);
app.use('/api', statesRoutes);
app.use('/api', ordersRoutes);

// Handler 404
app.use((req, res) => res.status(404).json({ message: 'Not found', path: req.path }));

// Handler de errores
app.use((err, _req, res, _next) => {
  console.error('ERROR:', err);
  res.status(500).json({ message: 'Error interno', error: err?.message });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
