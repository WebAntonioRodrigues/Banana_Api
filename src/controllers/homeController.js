const pool = require('../config/db');

async function getEstatisticasGlobais(req, res) {
	try {
		const [jogos] = await pool.query(`
      SELECT 
        SUM(ct.jogos) as jogos,
        SUM(ct.vitorias) as vitorias,
        SUM(ct.empates) as empates,
        SUM(ct.derrotas) as derrotas,
        SUM(ct.golos_marcados) as golos_marcados,
        SUM(ct.golos_sofridos) as golos_sofridos
      FROM competicoes_treinador ct
    `);

		const [treinadores] = await pool.query(`
      SELECT COUNT(*) as total FROM treinadores
    `);

		const [compras] = await pool.query(`
      SELECT COUNT(*) as total FROM transferencias WHERE tipo = 'compra'
    `);

		const [vendas] = await pool.query(`
      SELECT COUNT(*) as total FROM transferencias WHERE tipo = 'venda'
    `);

		res.json({
			jogos: jogos[0].jogos,
			vitorias: jogos[0].vitorias,
			empates: jogos[0].empates,
			derrotas: jogos[0].derrotas,
			golos_marcados: jogos[0].golos_marcados,
			golos_sofridos: jogos[0].golos_sofridos,
			treinadores: treinadores[0].total,
			jogadores_comprados: compras[0].total,
			jogadores_vendidos: vendas[0].total,
		});
	} catch (error) {
		res.status(500).json({ erro: 'Erro ao obter estatísticas globais' });
	}
}

module.exports = { getEstatisticasGlobais };
