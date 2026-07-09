const pool = require('../config/db');

async function getTreinadores(req, res) {
	try {
		const [rows] = await pool.query('SELECT * FROM treinadores');
		res.json(rows);
	} catch (error) {
		res.status(500).json({ erro: 'Erro ao obter treinadores' });
	}
}

async function getTreinador(req, res) {
	try {
		const { id } = req.params;
		const [rows] = await pool.query('SELECT * FROM treinadores WHERE id = ?', [id]);
		if (rows.length === 0) {
			return res.status(404).json({ erro: 'Treinador não encontrado' });
		}
		res.json(rows[0]);
	} catch (error) {
		res.status(500).json({ erro: 'Erro ao obter treinador' });
	}
}

module.exports = { getTreinadores, getTreinador };
