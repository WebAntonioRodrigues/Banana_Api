const pool = require('../config/db');

async function getJogadores(req, res) {
	try {
		const [rows] = await pool.query('SELECT * FROM jogadores');
		res.json(rows);
	} catch (error) {
		res.status(500).json({ erro: 'Erro ao obter jogadores' });
	}
};

async function getJogador(req, res) {
	try {
		const { id } = req.params;
		const [rows] = await pool.query('SELECT * FROM jogadores WHERE id = ?', [id]);
		if (rows.length === 0) {
			return res.status(404).json({ erro: 'Jogador não encontrado' });
		}
		res.json(rows[0]);
	} catch (error) {
		res.status(500).json({ erro: 'Erro ao obter jogador' });
	}
};

module.exports = { getJogadores, getJogador };
