const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const licensesRoutes = require('./routes/licenses');
const companiesRoutes = require('./routes/companies');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Rotas
app.use('/api/auth', authRoutes);
app.use('/api/licenses', licensesRoutes);
app.use('/api/companies', companiesRoutes);

// Rota raiz
app.get('/', (req, res) => {
  const html = `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CRM Licenciamento API</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); min-height: 100vh; display: flex; align-items: center; justify-content: center; }
        .container { background: white; padding: 2rem; border-radius: 15px; box-shadow: 0 20px 40px rgba(0,0,0,0.1); max-width: 600px; width: 90%; }
        h1 { color: #333; text-align: center; margin-bottom: 1rem; }
        .version { text-align: center; color: #666; margin-bottom: 2rem; }
        .endpoints { margin: 2rem 0; }
        .endpoint { background: #f8f9fa; padding: 1rem; margin: 0.5rem 0; border-radius: 8px; border-left: 4px solid #667eea; }
        .endpoint-url { font-family: monospace; color: #495057; font-weight: bold; }
        .frontend-btn { display: block; background: #28a745; color: white; text-decoration: none; padding: 1rem 2rem; border-radius: 8px; text-align: center; margin: 2rem 0; font-weight: bold; transition: background 0.3s; }
        .frontend-btn:hover { background: #218838; }
        .status { text-align: center; color: #28a745; font-weight: bold; }
    </style>
</head>
<body>
    <div class="container">
        <h1>🏢 CRM Licenciamento API</h1>
        <div class="version">Versão 1.0.0</div>
        
        <div class="status">✅ API Online e Funcionando</div>
        
        <div class="endpoints">
            <h3>📋 Endpoints Disponíveis:</h3>
            <div class="endpoint">
                <strong>Autenticação:</strong>
                <div class="endpoint-url">/api/auth</div>
            </div>
            <div class="endpoint">
                <strong>Empresas:</strong>
                <div class="endpoint-url">/api/companies</div>
            </div>
            <div class="endpoint">
                <strong>Licenças:</strong>
                <div class="endpoint-url">/api/licenses</div>
            </div>
            <div class="endpoint">
                <strong>Status da API:</strong>
                <div class="endpoint-url">/health</div>
            </div>
        </div>
        
        <a href="http://192.168.18.160:3000" class="frontend-btn">
            🚀 Acessar Aplicação Frontend
        </a>
        
        <div style="text-align: center; color: #666; font-size: 0.9rem;">
            <p>Servidor rodando em: <strong>http://192.168.18.160:3001</strong></p>
        </div>
    </div>
</body>
</html>`;
  res.send(html);
});

// Rota de saúde
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

const PORT = process.env.PORT || 3001;
const HOST = process.env.HOST || '0.0.0.0';

app.listen(PORT, HOST, () => {
  console.log(`Servidor rodando em http://${HOST}:${PORT}`);
  console.log(`Acesso local: http://192.168.18.160:${PORT}`);
});