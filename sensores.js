const express = require('express');
const router = express.Router();
const pool = require('../config/db');

// GET /api/sensores — listar todos
router.get('/', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT id, identificacao, nome, descricao, estado FROM sensores ORDER BY identificacao'
        );
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ erro: 'Erro ao consultar sensores' });
    }
});

// GET /api/sensores/:id — consultar um sensor
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(
            'SELECT id, identificacao, nome, descricao, estado FROM sensores WHERE id = $1',
            [id]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ erro: 'Sensor não encontrado' });
        }
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ erro: 'Erro ao consultar sensor' });
    }
});

// GET /api/sensores/:id/ultima-leitura — leitura mais recente
router.get('/:id/ultima-leitura', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(
            `SELECT l.*, s.identificacao 
             FROM leituras l 
             JOIN sensores s ON l.sensor_id = s.id 
             WHERE l.sensor_id = $1 
             ORDER BY l.data_leitura DESC 
             LIMIT 1`,
            [id]
        );
        if (result.rows.length === 0) return res.json(null);
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ erro: 'Erro ao consultar última leitura' });
    }
});

// GET /api/sensores/:id/leituras — histórico do sensor
router.get('/:id/leituras', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(
            `SELECT l.*, s.identificacao 
             FROM leituras l 
             JOIN sensores s ON l.sensor_id = s.id 
             WHERE l.sensor_id = $1 
             ORDER BY l.data_leitura DESC`,
            [id]
        );
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ erro: 'Erro ao consultar histórico' });
    }
});

module.exports = router;