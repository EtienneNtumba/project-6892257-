import { useState } from 'react';

interface AdvancedFiltersProps {
  onFilterChange: (filters: any) => void;
}

export default function AdvancedFilters({ onFilterChange }: AdvancedFiltersProps) {
  const [filters, setFilters] = useState({
    agent: '',
    period: '',
    zone: '',
    status: ''
  });

  const handleChange = (key: string, value: string) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-900">Filtres Avancés</h3>
        <button
          onClick={() => {
            setFilters({ agent: '', period: '', zone: '', status: '' });
            onFilterChange({ agent: '', period: '', zone: '', status: '' });
          }}
          className="text-sm text-emerald-600 hover:text-emerald-700 font-medium"
        >
          Réinitialiser
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Agent Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Agent</label>
          <select
            value={filters.agent}
            onChange={(e) => handleChange('agent', e.target.value)}
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm"
          >
            <option value="">Tous les agents</option>
            <option value="Dr. Amina Diallo">Dr. Amina Diallo</option>
            <option value="Dr. Kwame Mensah">Dr. Kwame Mensah</option>
            <option value="Dr. Fatima Hassan">Dr. Fatima Hassan</option>
            <option value="Dr. Ibrahim Koné">Dr. Ibrahim Koné</option>
            <option value="Dr. Aisha Mwangi">Dr. Aisha Mwangi</option>
            <option value="Dr. Mohamed Saleh">Dr. Mohamed Saleh</option>
            <option value="Dr. Grace Okafor">Dr. Grace Okafor</option>
            <option value="Dr. Youssef Benali">Dr. Youssef Benali</option>
          </select>
        </div>

        {/* Period Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Période</label>
          <select
            value={filters.period}
            onChange={(e) => handleChange('period', e.target.value)}
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm"
          >
            <option value="">Toutes les périodes</option>
            <option value="2024-12">Décembre 2024</option>
            <option value="2024-11">Novembre 2024</option>
            <option value="2024-10">Octobre 2024</option>
            <option value="2024-q4">T4 2024</option>
            <option value="2024-q3">T3 2024</option>
            <option value="2024">Année 2024</option>
          </select>
        </div>

        {/* Zone Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Zone</label>
          <select
            value={filters.zone}
            onChange={(e) => handleChange('zone', e.target.value)}
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm"
          >
            <option value="">Toutes les zones</option>
            <option value="Afrique de l'Ouest">Afrique de l'Ouest</option>
            <option value="Afrique Centrale">Afrique Centrale</option>
            <option value="Afrique de l'Est">Afrique de l'Est</option>
            <option value="Afrique Australe">Afrique Australe</option>
            <option value="Afrique du Nord">Afrique du Nord</option>
            <option value="Asie du Sud">Asie du Sud</option>
            <option value="Moyen-Orient">Moyen-Orient</option>
          </select>
        </div>

        {/* Status Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Statut</label>
          <select
            value={filters.status}
            onChange={(e) => handleChange('status', e.target.value)}
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm"
          >
            <option value="">Tous les statuts</option>
            <option value="Approuvé">Approuvé</option>
            <option value="En révision">En révision</option>
            <option value="Soumis">Soumis</option>
          </select>
        </div>
      </div>
    </div>
  );
}