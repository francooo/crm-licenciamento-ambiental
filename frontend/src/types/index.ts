export interface User {
  id: number;
  nome: string;
  email: string;
  perfil: 'admin' | 'gestor' | 'usuario';
}

export interface Company {
  id: number;
  razao_social: string;
  cnpj: string;
  endereco?: string;
  responsavel?: string;
  email?: string;
  telefone?: string;
}

export interface License {
  id: number;
  company_id: number;
  tipo: 'LP' | 'LI' | 'LO' | 'LAU';
  orgao_ambiental: string;
  protocolo?: string;
  data_protocolo?: string;
  data_validade?: string;
  status: 'aguardando_protocolo' | 'em_analise' | 'deferido' | 'indeferido' | 'vencido';
  observacoes?: string;
  razao_social?: string;
  cnpj?: string;
}

export interface DashboardStats {
  total: string;
  em_analise: string;
  deferido: string;
  vencendo: string;
}