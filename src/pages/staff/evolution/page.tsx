import { useState } from 'react';
import { agentsEvolution } from '../../../mocks/agentsEvolution';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export default function StaffEvolutionPage() {
  const [selectedAgent, setSelectedAgent] = useState<string>(agentsEvolution[0].id);

  const currentAgent = agentsEvolution.find(agent => agent.id === selectedAgent);

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <i className="ri-arrow-up-line text-green-600"></i>;
      case 'down': return <i className="ri-arrow-down-line text-red-600"></i>;
      case 'stable': return <i className="ri-subtract-line text-gray-600"></i>;
      default: return null;
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'up': return 'text-green-600';
      case 'down': return 'text-red-600';
      case 'stable': return 'text-gray-600';
      default: return 'text-gray-600';
    }
  };

  const calculateAnciennite = (hireDate: string) => {
    const hire = new Date(hireDate);
    const now = new Date();
    const months = (now.getFullYear() - hire.getFullYear()) * 12 + (now.getMonth() - hire.getMonth());
    const years = Math.floor(months / 12);
    const remainingMonths = months % 12;
    return years > 0 ? `${years} an${years > 1 ? 's' : ''} ${remainingMonths} mois` : `${remainingMonths} mois`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-700 to-amber-600 text-white py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">Évolution des Agents</h1>
          <p className="text-emerald-50 text-lg">Suivi de la performance et progression professionnelle</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Sélection Agent */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8 border border-gray-100">
          <label className="block text-sm font-medium text-gray-700 mb-2">Sélectionner un agent</label>
          <select
            value={selectedAgent}
            onChange={(e) => setSelectedAgent(e.target.value)}
            className="w-full md:w-96 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm"
          >
            {agentsEvolution.map(agent => (
              <option key={agent.id} value={agent.id}>
                {agent.name} - {agent.position}
              </option>
            ))}
          </select>
        </div>

        {currentAgent && (
          <>
            {/* Profil Agent */}
            <div className="bg-white rounded-lg shadow-sm p-6 mb-8 border border-gray-100">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-emerald-600 to-amber-600 rounded-full flex items-center justify-center text-white font-bold text-2xl">
                    {currentAgent.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">{currentAgent.name}</h2>
                    <p className="text-gray-600">{currentAgent.position}</p>
                    <p className="text-sm text-gray-500">{currentAgent.region}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600 mb-1">Performance globale</p>
                  <div className="flex items-center space-x-2">
                    <p className="text-3xl font-bold text-emerald-700">{currentAgent.performance}%</p>
                    {getTrendIcon(currentAgent.trend)}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-emerald-700 font-medium">Missions complétées</span>
                    <i className="ri-checkbox-circle-line text-emerald-600 text-xl"></i>
                  </div>
                  <p className="text-3xl font-bold text-emerald-900">{currentAgent.missionsCompleted}</p>
                </div>

                <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-amber-700 font-medium">Ancienneté</span>
                    <i className="ri-calendar-line text-amber-600 text-xl"></i>
                  </div>
                  <p className="text-lg font-bold text-amber-900">{calculateAnciennite(currentAgent.hireDate)}</p>
                </div>

                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-blue-700 font-medium">Promotions</span>
                    <i className="ri-trophy-line text-blue-600 text-xl"></i>
                  </div>
                  <p className="text-3xl font-bold text-blue-900">{currentAgent.promotions.length}</p>
                </div>

                <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-indigo-700 font-medium">Tendance</span>
                    <i className="ri-line-chart-line text-indigo-600 text-xl"></i>
                  </div>
                  <p className={`text-2xl font-bold ${getTrendColor(currentAgent.trend)}`}>
                    {currentAgent.trend === 'up' ? 'En hausse' : currentAgent.trend === 'down' ? 'En baisse' : 'Stable'}
                  </p>
                </div>
              </div>
            </div>

            {/* Graphique Performance Mensuelle */}
            <div className="bg-white rounded-lg shadow-sm p-6 mb-8 border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Performance mensuelle</h3>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={currentAgent.monthlyPerformance}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" stroke="#6b7280" style={{ fontSize: '12px' }} />
                  <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#fff', 
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      fontSize: '14px'
                    }}
                  />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="performance" 
                    stroke="#10b981" 
                    strokeWidth={3}
                    name="Performance (%)"
                    dot={{ fill: '#10b981', r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Graphique Missions Complétées */}
            <div className="bg-white rounded-lg shadow-sm p-6 mb-8 border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Missions complétées par mois</h3>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={currentAgent.monthlyPerformance}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" stroke="#6b7280" style={{ fontSize: '12px' }} />
                  <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#fff', 
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      fontSize: '14px'
                    }}
                  />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="missions" 
                    stroke="#f59e0b" 
                    strokeWidth={3}
                    name="Missions"
                    dot={{ fill: '#f59e0b', r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Historique des Promotions */}
            {currentAgent.promotions.length > 0 && (
              <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Historique des promotions</h3>
                <div className="space-y-4">
                  {currentAgent.promotions.map((promotion, index) => (
                    <div key={index} className="flex items-start space-x-4 p-4 bg-gradient-to-r from-emerald-50 to-amber-50 rounded-lg border border-emerald-200">
                      <div className="w-12 h-12 bg-emerald-600 rounded-full flex items-center justify-center flex-shrink-0">
                        <i className="ri-trophy-line text-white text-xl"></i>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-600 mb-1">{promotion.date}</p>
                        <p className="text-lg font-semibold text-gray-900">
                          {promotion.from} → {promotion.to}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {currentAgent.promotions.length === 0 && (
              <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Historique des promotions</h3>
                <div className="text-center py-8">
                  <i className="ri-trophy-line text-gray-300 text-5xl mb-4"></i>
                  <p className="text-gray-500">Aucune promotion pour le moment</p>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}