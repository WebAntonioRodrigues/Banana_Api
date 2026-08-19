const pool = require('../config/db');

async function getTreinadores(req, res) {
	try {
		const [rows] = await pool.query(`
  SELECT 
    t.*,
    GROUP_CONCAT(et.epoca_id ORDER BY et.epoca_id SEPARATOR ', ') as epocas,
    MIN(et.id) as primeiro_id
  FROM treinadores t
  LEFT JOIN epocas_treinador et ON t.id = et.treinador_id
  GROUP BY t.id
  ORDER BY primeiro_id DESC
`);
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
