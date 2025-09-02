const users = [
  { id: 1, nome: 'Admin Sistema', email: 'admin@crm.com', senha: '$2b$10$rQZ8kqXvZ8kqXvZ8kqXvZe', perfil: 'admin' },
  { id: 2, nome: 'João Consultor', email: 'joao@consultor.com', senha: '$2b$10$rQZ8kqXvZ8kqXvZ8kqXvZe', perfil: 'consultor' }
];

const companies = [
  { id: 1, razao_social: 'Empresa Teste Ltda', cnpj: '12.345.678/0001-90', endereco: 'Rua Teste, 123', responsavel: 'João Silva', email: 'contato@teste.com', telefone: '(11) 99999-9999', user_id: 1 }
];

const licenses = [
  { id: 1, company_id: 1, tipo: 'LP', orgao_ambiental: 'IBAMA', protocolo: '123456', data_protocolo: '2024-01-15', data_validade: '2025-01-15', status: 'deferido', observacoes: 'Licença aprovada' }
];

module.exports = { users, companies, licenses };