const pool = require('../config/db');

async function getEpocas(req, res) {
	try {
		const [rows] = await pool.query('SELECT * FROM epocas');
		res.json(rows);
	} catch (error) {
		res.status(500).json({ erro: 'Erro ao obter épocas' });
	}
};

async function getTrofeusTotais(req, res) {
	try {
		const [rows] = await pool.query('SELECT trofeu, COUNT(*) as quantidade FROM trofeus_epoca GROUP BY trofeu');
		res.json(rows);
	} catch (error) {
		res.status(500).json({ erro: 'Erro ao obter troféus' });
	}
};

module.exports = { getEpocas , getTrofeusTotais };
