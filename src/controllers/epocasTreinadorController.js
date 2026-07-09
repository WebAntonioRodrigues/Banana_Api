const pool = require('../config/db');

async function getEpocasTreinador(req, res) {
	try {
		const { id } = req.params;
		const [rows] = await pool.query(
			`SELECT et.id, et.epoca_id, et.periodo, e.europa, e.posicao_liga
       FROM epocas_treinador et
       JOIN epocas e ON et.epoca_id = e.id
       WHERE et.treinador_id = ?`,
			[id],
		);
		res.json(rows);
	} catch (error) {
		res.status(500).json({ erro: 'Erro ao obter épocas do treinador' });
	}
}

async function getEpocaTreinadorDetalhe(req, res) {
	try {
        const { id, epoca_id } = req.params;
        console.log('id:', id);
				console.log('epoca_id:', epoca_id);

		const [epocaTreinador] = await pool.query(`SELECT id FROM epocas_treinador WHERE treinador_id = ? AND epoca_id = ?`, [id, epoca_id]);

		if (epocaTreinador.length === 0) {
			return res.status(404).json({ erro: 'Época não encontrada para este treinador' });
		}

		const epocasTreinadorId = epocaTreinador[0].id;

		const [competicoes] = await pool.query(`SELECT * FROM competicoes_treinador WHERE epocas_treinador_id = ?`, [epocasTreinadorId]);

		const [trofeus] = await pool.query(`SELECT * FROM trofeus_treinador WHERE epocas_treinador_id = ?`, [epocasTreinadorId]);

		res.json({ competicoes, trofeus });
	} catch (error) {
		res.status(500).json({ erro: 'Erro ao obter detalhe da época do treinador' });
	}
};

module.exports = { getEpocasTreinador, getEpocaTreinadorDetalhe };