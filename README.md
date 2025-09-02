# 🌱 EcoLicense - CRM Licenciamento Ambiental

Sistema completo para gestão de licenças ambientais, desenvolvido com React.js, Node.js e PostgreSQL.

## 🚀 Funcionalidades

### 🔐 Autenticação e Autorização
- Sistema de login/cadastro
- 3 perfis de usuário: Admin, Gestor, Usuário
- Controle de permissões por tela e ação

### 📊 Dashboard
- Visão geral do sistema
- Métricas e indicadores

### 🏢 Gestão de Clientes
- Cadastro completo de empresas
- Validação automática de CNPJ
- Controle de dados de contato

### 📄 Gestão de Licenças
- Tipos: LP, LI, LO, LAU
- Controle de status e prazos
- Vinculação com empresas

### 🎨 Interface
- Design responsivo com Tailwind CSS
- Menu lateral com navegação intuitiva
- Modais para cadastro/edição
- Cores: Amarelo (#FFC107) e tons de cinza

## 🛠️ Tecnologias

### Frontend
- **React.js** com TypeScript
- **Tailwind CSS** para estilização
- **React Router** para navegação
- **Axios** para requisições HTTP

### Backend
- **Node.js** com Express
- **PostgreSQL** como banco de dados
- **JWT** para autenticação
- **bcrypt** para criptografia

### DevOps
- **Docker** para containerização
- **Docker Compose** para orquestração

## 📦 Instalação

### Pré-requisitos
- Node.js 16+
- Docker Desktop
- Git

### 1. Clone o repositório
```bash
git clone https://github.com/seu-usuario/crm-licenciamento.git
cd crm-licenciamento
```

### 2. Inicie o projeto
```bash
# Execute o script de inicialização
start.bat

# Ou manualmente:
# 1. Inicie o Docker Desktop
# 2. docker-compose up -d
# 3. cd backend && npm install && npm run dev
# 4. cd frontend && npm install && npm start
```

### 3. Acesse a aplicação
- **Frontend:** http://localhost:3000
- **Backend:** http://localhost:3001
- **Rede local:** http://192.168.18.160:3000

## 👥 Perfis de Usuário

### 🔴 Admin
- Acesso total ao sistema
- CRUD completo em todas as entidades
- Gerenciamento de usuários

### 🟡 Gestor
- Criar e editar empresas e licenças
- Visualizar usuários
- Acesso ao dashboard

### 🟢 Usuário
- Apenas visualização
- Acesso limitado ao dashboard

## 🗄️ Estrutura do Banco

### Tabelas Principais
- `users` - Usuários do sistema
- `companies` - Empresas clientes
- `licenses` - Licenças ambientais
- `documents` - Documentos anexos
- `notifications` - Alertas de vencimento

## 🔧 Configuração

### Variáveis de Ambiente

#### Backend (.env)
```env
PORT=3001
HOST=0.0.0.0
DB_HOST=localhost
DB_PORT=5432
DB_NAME=crm_licenciamento
DB_USER=admin
DB_PASSWORD=admin123
JWT_SECRET=crm_licenciamento_secret_key_2024
```

#### Frontend (.env)
```env
HOST=0.0.0.0
PORT=3000
GENERATE_SOURCEMAP=false
```

## 📱 Responsividade

O sistema é totalmente responsivo, funcionando em:
- 💻 Desktop
- 📱 Mobile
- 📟 Tablet

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👨‍💻 Desenvolvedor

Desenvolvido por **Andrews Franco**

---

⭐ Se este projeto te ajudou, deixe uma estrela no repositório!