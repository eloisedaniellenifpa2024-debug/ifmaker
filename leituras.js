const express = require('express');
const router = express.Router();
const pool = require('../config/db');

// GET /api/leituras — todas as leituras
router.get('/', async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT l.*, s.identificacao, s.nome 
             FROM leituras l 
             JOIN sensores s ON l.sensor_id = s.id 
             ORDER BY l.data_leitura DESC`
        );
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ erro: 'Erro ao consultar leituras' });
    }
});

module.exports = router;