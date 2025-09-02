const pool = require('../config/database');

const getCompanies = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM companies ORDER BY razao_social');
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar empresas' });
  }
};

const createCompany = async (req, res) => {
  try {
    const { razao_social, cnpj, endereco, responsavel, email, telefone } = req.body;
    
    const result = await pool.query(
      `INSERT INTO companies (razao_social, cnpj, endereco, responsavel, email, telefone, user_id) 
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
      [razao_social, cnpj, endereco, responsavel, email, telefone, req.user.id]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    if (error.code === '23505') {
      return res.status(400).json({ error: 'CNPJ já cadastrado' });
    }
    res.status(500).json({ error: 'Erro ao criar empresa' });
  }
};

const updateCompany = async (req, res) => {
  try {
    const { id } = req.params;
    const { razao_social, endereco, responsavel, email, telefone } = req.body;
    
    const result = await pool.query(
      `UPDATE companies SET razao_social = $1, endereco = $2, responsavel = $3, 
       email = $4, telefone = $5, updated_at = CURRENT_TIMESTAMP 
       WHERE id = $6 RETURNING *`,
      [razao_social, endereco, responsavel, email, telefone, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Empresa não encontrada' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao atualizar empresa' });
  }
};

module.exports = { getCompanies, createCompany, updateCompany };