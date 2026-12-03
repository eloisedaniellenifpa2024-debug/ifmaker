const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const sensoresRoutes = require('./routes/sensores');
const leiturasRoutes = require('./routes/leituras');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Servir o frontend (HTML/CSS/JS)
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// Rotas da API
app.use('/api/sensores', sensoresRoutes);
app.use('/api/leituras', leiturasRoutes);

// Rota raiz — abre o index.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'frontend', 'index.html'));
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`\n MODULAGRO rodando em: http://localhost:${PORT}`);
    console.log(`API disponível em: http://localhost:${PORT}/api\n`);
});