import { useState } from 'react';
import { agentsPayments, financialSummary } from '../../../mocks/staffPayments';

export default function StaffPaymentsPage() {
  const [selectedAgent, setSelectedAgent] = useState<string>('all');
  const [selectedPeriod, setSelectedPeriod] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');

  const filteredAgents = agentsPayments.filter(agent => {
    if (selectedAgent !== 'all' && agent.id !== selectedAgent) return false;
    if (selectedStatus !== 'all' && agent.status !== selectedStatus) return false;
    return true;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-emerald-100 text-emerald-700';
      case 'processing': return 'bg-amber-100 text-amber-700';
      case 'pending': return 'bg-orange-100 text-orange-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'paid': return 'Payé';
      case 'processing': return 'En cours';
      case 'pending': return 'En attente';
      default: return status;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-700 to-amber-600 text-white py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">Gestion des Paiements</h1>
          <p className="text-emerald-50 text-lg">Suivi des paiements et bulletins de paie des agents</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Résumé Financier */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Total Versé</span>
              <i className="ri-money-euro-circle-line text-emerald-600 text-xl"></i>
            </div>
            <p className="text-3xl font-bold text-gray-900">{financialSummary.totalPaid.toLocaleString()}€</p>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">En Attente</span>
              <i className="ri-time-line text-amber-600 text-xl"></i>
            </div>
            <p className="text-3xl font-bold text-gray-900">{financialSummary.pendingAmount.toLocaleString()}€</p>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Budget Restant</span>
              <i className="ri-wallet-3-line text-blue-600 text-xl"></i>
            </div>
            <p className="text-3xl font-bold text-gray-900">{financialSummary.budgetRemaining.toLocaleString()}€</p>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Total Agents</span>
              <i className="ri-team-line text-indigo-600 text-xl"></i>
            </div>
            <p className="text-3xl font-bold text-gray-900">{financialSummary.totalAgents}</p>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Agents Actifs</span>
              <i className="ri-user-star-line text-green-600 text-xl"></i>
            </div>
            <p className="text-3xl font-bold text-gray-900">{financialSummary.activeAgents}</p>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Paiement Moyen</span>
              <i className="ri-bar-chart-box-line text-teal-600 text-xl"></i>
            </div>
            <p className="text-3xl font-bold text-gray-900">{financialSummary.averagePayment.toLocaleString()}€</p>
          </div>
        </div>

        {/* Filtres */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8 border border-gray-100">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Agent</label>
              <select
                value={selectedAgent}
                onChange={(e) => setSelectedAgent(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm"
              >
                <option value="all">Tous les agents</option>
                {agentsPayments.map(agent => (
                  <option key={agent.id} value={agent.id}>{agent.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Période</label>
              <select
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm"
              >
                <option value="all">Toutes les périodes</option>
                <option value="2024-01">Janvier 2024</option>
                <option value="2023-12">Décembre 2023</option>
                <option value="2023-11">Novembre 2023</option>
                <option value="2023-10">Octobre 2023</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Statut</label>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm"
              >
                <option value="all">Tous les statuts</option>
                <option value="active">Actif</option>
                <option value="inactive">Inactif</option>
              </select>
            </div>
          </div>
        </div>

        {/* Liste des Agents et Paiements */}
        <div className="space-y-6">
          {filteredAgents.map(agent => (
            <div key={agent.id} className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
              {/* En-tête Agent */}
              <div className="bg-gradient-to-r from-emerald-50 to-amber-50 p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-emerald-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                      {agent.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{agent.name}</h3>
                      <p className="text-sm text-gray-600">{agent.position} • {agent.region}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600 mb-1">Total versé</p>
                    <p className="text-2xl font-bold text-emerald-700">{agent.totalPaid.toLocaleString()}€</p>
                  </div>
                </div>
              </div>

              {/* Historique des Paiements */}
              <div className="p-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Historique des paiements</h4>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Date</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Période</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Montant</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Référence</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Statut</th>
                        <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {agent.paymentHistory.map((payment, index) => (
                        <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-3 px-4 text-sm text-gray-900">{payment.date}</td>
                          <td className="py-3 px-4 text-sm text-gray-900">{payment.period}</td>
                          <td className="py-3 px-4 text-sm font-semibold text-gray-900">{payment.amount.toLocaleString()}€</td>
                          <td className="py-3 px-4 text-sm text-gray-600">{payment.reference}</td>
                          <td className="py-3 px-4">
                            <span className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${getStatusColor(payment.status)}`}>
                              {getStatusText(payment.status)}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-right">
                            <button className="text-emerald-600 hover:text-emerald-700 text-sm font-medium whitespace-nowrap cursor-pointer">
                              <i className="ri-download-line mr-1"></i>
                              Télécharger
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}