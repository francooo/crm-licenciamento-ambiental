const pool = require('../config/database');

const getLicenses = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT l.*, c.razao_social, c.cnpj 
      FROM licenses l 
      JOIN companies c ON l.company_id = c.id 
      ORDER BY l.created_at DESC
    `);
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar licenças' });
  }
};

const createLicense = async (req, res) => {
  try {
    const { company_id, tipo, orgao_ambiental, protocolo, data_protocolo, data_validade, observacoes } = req.body;
    
    const result = await pool.query(
      `INSERT INTO licenses (company_id, tipo, orgao_ambiental, protocolo, data_protocolo, data_validade, observacoes) 
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
      [company_id, tipo, orgao_ambiental, protocolo, data_protocolo, data_validade, observacoes]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao criar licença' });
  }
};

const updateLicense = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, observacoes } = req.body;
    
    const result = await pool.query(
      'UPDATE licenses SET status = $1, observacoes = $2, updated_at = CURRENT_TIMESTAMP WHERE id = $3 RETURNING *',
      [status, observacoes, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Licença não encontrada' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao atualizar licença' });
  }
};

const getDashboard = async (req, res) => {
  try {
    const stats = await pool.query(`
      SELECT 
        COUNT(*) as total,
        COUNT(CASE WHEN status = 'em_analise' THEN 1 END) as em_analise,
        COUNT(CASE WHEN status = 'deferido' THEN 1 END) as deferido,
        COUNT(CASE WHEN data_validade < CURRENT_DATE + INTERVAL '30 days' THEN 1 END) as vencendo
      FROM licenses
    `);

    res.json(stats.rows[0]);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar estatísticas' });
  }
};

module.exports = { getLicenses, createLicense, updateLicense, getDashboard };