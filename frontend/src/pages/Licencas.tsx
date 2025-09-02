import React, { useState, useEffect } from 'react';
import { usePermissions } from '../contexts/PermissionsContext';
import { licensesAPI, companiesAPI } from '../services/api';

interface Licenca {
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
}

const Licencas: React.FC = () => {
  const [licencas, setLicencas] = useState<Licenca[]>([]);
  const [companies, setCompanies] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editingLicenca, setEditingLicenca] = useState<Licenca | null>(null);
  const [loading, setLoading] = useState(true);
  const { hasPermission } = usePermissions();

  const [formData, setFormData] = useState({
    company_id: '',
    tipo: 'LP' as 'LP' | 'LI' | 'LO' | 'LAU',
    orgao_ambiental: '',
    protocolo: '',
    data_protocolo: '',
    data_validade: '',
    status: 'aguardando_protocolo' as any,
    observacoes: ''
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [licencasRes, companiesRes] = await Promise.all([
        licensesAPI.getAll(),
        companiesAPI.getAll()
      ]);
      setLicencas(licencasRes.data);
      setCompanies(companiesRes.data);
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingLicenca) {
        await licensesAPI.update(editingLicenca.id, formData);
      } else {
        await licensesAPI.create(formData);
      }
      loadData();
      closeModal();
    } catch (error) {
      console.error('Erro ao salvar licença:', error);
    }
  };

  const openModal = (licenca?: Licenca) => {
    if (licenca) {
      setEditingLicenca(licenca);
      setFormData({
        company_id: licenca.company_id.toString(),
        tipo: licenca.tipo,
        orgao_ambiental: licenca.orgao_ambiental,
        protocolo: licenca.protocolo || '',
        data_protocolo: licenca.data_protocolo || '',
        data_validade: licenca.data_validade || '',
        status: licenca.status,
        observacoes: licenca.observacoes || ''
      });
    } else {
      setEditingLicenca(null);
      setFormData({
        company_id: '',
        tipo: 'LP',
        orgao_ambiental: '',
        protocolo: '',
        data_protocolo: '',
        data_validade: '',
        status: 'aguardando_protocolo',
        observacoes: ''
      });
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingLicenca(null);
  };

  const getStatusColor = (status: string) => {
    const colors = {
      aguardando_protocolo: 'bg-yellow-100 text-yellow-800',
      em_analise: 'bg-blue-100 text-blue-800',
      deferido: 'bg-green-100 text-green-800',
      indeferido: 'bg-red-100 text-red-800',
      vencido: 'bg-gray-100 text-gray-800'
    };
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  if (loading) {
    return <div className="flex justify-center items-center h-64">Carregando...</div>;
  }

  return (
    <div>
      {/* Header com botão Adicionar */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Licenças</h1>
        {hasPermission('licenses', 'create') && (
          <button
            onClick={() => openModal()}
            className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
          >
            <span>+</span>
            <span>Adicionar Licença</span>
          </button>
        )}
      </div>

      {/* Tabela de Licenças */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Empresa
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Tipo
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Órgão Ambiental
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Validade
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Ações
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {licencas.map((licenca) => (
              <tr key={licenca.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {licenca.razao_social}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {licenca.tipo}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {licenca.orgao_ambiental}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(licenca.status)}`}>
                    {licenca.status.replace('_', ' ')}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {licenca.data_validade ? new Date(licenca.data_validade).toLocaleDateString() : '-'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                  {hasPermission('licenses', 'update') && (
                    <button
                      onClick={() => openModal(licenca)}
                      className="text-yellow-600 hover:text-yellow-900"
                    >
                      Editar
                    </button>
                  )}
                  <button className="text-blue-600 hover:text-blue-900">
                    Visualizar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-10 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                {editingLicenca ? 'Editar Licença' : 'Nova Licença'}
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <select
                  value={formData.company_id}
                  onChange={(e) => setFormData({...formData, company_id: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                  required
                >
                  <option value="">Selecione a empresa</option>
                  {companies.map((company) => (
                    <option key={company.id} value={company.id}>
                      {company.razao_social}
                    </option>
                  ))}
                </select>
                <select
                  value={formData.tipo}
                  onChange={(e) => setFormData({...formData, tipo: e.target.value as any})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                  required
                >
                  <option value="LP">LP - Licença Prévia</option>
                  <option value="LI">LI - Licença de Instalação</option>
                  <option value="LO">LO - Licença de Operação</option>
                  <option value="LAU">LAU - Licença de Autorização</option>
                </select>
                <input
                  type="text"
                  placeholder="Órgão Ambiental"
                  value={formData.orgao_ambiental}
                  onChange={(e) => setFormData({...formData, orgao_ambiental: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                  required
                />
                <input
                  type="text"
                  placeholder="Protocolo"
                  value={formData.protocolo}
                  onChange={(e) => setFormData({...formData, protocolo: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                />
                <input
                  type="date"
                  placeholder="Data do Protocolo"
                  value={formData.data_protocolo}
                  onChange={(e) => setFormData({...formData, data_protocolo: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                />
                <input
                  type="date"
                  placeholder="Data de Validade"
                  value={formData.data_validade}
                  onChange={(e) => setFormData({...formData, data_validade: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                />
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({...formData, status: e.target.value as any})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                >
                  <option value="aguardando_protocolo">Aguardando Protocolo</option>
                  <option value="em_analise">Em Análise</option>
                  <option value="deferido">Deferido</option>
                  <option value="indeferido">Indeferido</option>
                  <option value="vencido">Vencido</option>
                </select>
                <textarea
                  placeholder="Observações"
                  value={formData.observacoes}
                  onChange={(e) => setFormData({...formData, observacoes: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                  rows={3}
                />
                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-yellow-500 text-white rounded-md hover:bg-yellow-600"
                  >
                    Salvar
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Licencas;