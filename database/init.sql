-- Criação das tabelas do CRM Licenciamento Ambiental

CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    senha VARCHAR(255) NOT NULL,
    perfil VARCHAR(50) CHECK (perfil IN ('admin', 'consultor', 'cliente')) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE companies (
    id SERIAL PRIMARY KEY,
    razao_social VARCHAR(255) NOT NULL,
    cnpj VARCHAR(18) UNIQUE NOT NULL,
    endereco TEXT,
    responsavel VARCHAR(255),
    email VARCHAR(255),
    telefone VARCHAR(20),
    user_id INTEGER REFERENCES users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE licenses (
    id SERIAL PRIMARY KEY,
    company_id INTEGER REFERENCES companies(id) NOT NULL,
    tipo VARCHAR(10) CHECK (tipo IN ('LP', 'LI', 'LO', 'LAU')) NOT NULL,
    orgao_ambiental VARCHAR(255) NOT NULL,
    protocolo VARCHAR(100),
    data_protocolo DATE,
    data_validade DATE,
    status VARCHAR(50) CHECK (status IN ('aguardando_protocolo', 'em_analise', 'deferido', 'indeferido', 'vencido')) DEFAULT 'aguardando_protocolo',
    observacoes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE documents (
    id SERIAL PRIMARY KEY,
    license_id INTEGER REFERENCES licenses(id) NOT NULL,
    tipo VARCHAR(100) NOT NULL,
    nome_arquivo VARCHAR(255) NOT NULL,
    caminho_armazenamento VARCHAR(500) NOT NULL,
    tamanho_arquivo INTEGER,
    data_upload TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE notifications (
    id SERIAL PRIMARY KEY,
    license_id INTEGER REFERENCES licenses(id) NOT NULL,
    data_alerta DATE NOT NULL,
    mensagem TEXT NOT NULL,
    enviado BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Índices para performance
CREATE INDEX idx_licenses_company_id ON licenses(company_id);
CREATE INDEX idx_licenses_status ON licenses(status);
CREATE INDEX idx_documents_license_id ON documents(license_id);
CREATE INDEX idx_notifications_license_id ON notifications(license_id);

-- Dados iniciais
INSERT INTO users (nome, email, senha, perfil) VALUES 
('Admin Sistema', 'admin@crm.com', '$2b$10$rQZ8kqXvZ8kqXvZ8kqXvZe', 'admin'),
('João Consultor', 'joao@consultor.com', '$2b$10$rQZ8kqXvZ8kqXvZ8kqXvZe', 'consultor');