const express = require('express');
const cors = require('cors');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { users, companies, licenses } = require('./database-local');

const app = express();
app.use(cors());
app.use(express.json());

const JWT_SECRET = 'crm_secret_key';

// Auth middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  
  if (!token) return res.status(401).json({ error: 'Token requerido' });
  
  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: 'Token inválido' });
    req.user = user;
    next();
  });
};

// Auth routes
app.post('/api/auth/login', async (req, res) => {
  const { email, senha } = req.body;
  const user = users.find(u => u.email === email);
  
  if (!user || senha !== 'admin123') {
    return res.status(401).json({ error: 'Credenciais inválidas' });
  }
  
  const token = jwt.sign({ id: user.id, email: user.email, perfil: user.perfil }, JWT_SECRET);
  res.json({ token, user: { id: user.id, nome: user.nome, email: user.email, perfil: user.perfil } });
});

// Dashboard
app.get('/api/licenses/dashboard', authenticateToken, (req, res) => {
  res.json({
    total: licenses.length.toString(),
    em_analise: licenses.filter(l => l.status === 'em_analise').length.toString(),
    deferido: licenses.filter(l => l.status === 'deferido').length.toString(),
    vencendo: '0'
  });
});

// Licenses
app.get('/api/licenses', authenticateToken, (req, res) => {
  const result = licenses.map(license => {
    const company = companies.find(c => c.id === license.company_id);
    return { ...license, razao_social: company?.razao_social, cnpj: company?.cnpj };
  });
  res.json(result);
});

// Companies
app.get('/api/companies', authenticateToken, (req, res) => {
  res.json(companies);
});

app.listen(3001, '0.0.0.0', () => {
  console.log('🚀 Backend rodando em:');
  console.log('   - http://localhost:3001');
  console.log('   - http://192.168.18.160:3001');
  console.log('📊 API Health disponível');
});