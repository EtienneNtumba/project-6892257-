import { useState } from 'react';
import ReportsHeader from '../../reports/components/ReportsHeader';
import KPICards from '../../reports/components/KPICards';
import VaccinationChart from '../../reports/components/VaccinationChart';
import RegionalChart from '../../reports/components/RegionalChart';
import CoverageChart from '../../reports/components/CoverageChart';
import MissionReportsTable from '../../reports/components/MissionReportsTable';
import PerformanceAnalysis from '../../reports/components/PerformanceAnalysis';
import AdvancedFilters from './components/AdvancedFilters';
import ExportButtons from './components/ExportButtons';

export default function StaffReportsPage() {
  const [filters, setFilters] = useState({
    agent: '',
    period: '',
    zone: '',
    status: ''
  });

  const handleFilterChange = (newFilters: any) => {
    setFilters(newFilters);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header with Export */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Rapports et Analyses</h1>
            <p className="text-gray-600">Statistiques détaillées et analyses de performance</p>
          </div>
          <ExportButtons />
        </div>

        {/* Advanced Filters */}
        <AdvancedFilters onFilterChange={handleFilterChange} />

        {/* Active Filters Display */}
        {(filters.agent || filters.period || filters.zone || filters.status) && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 mb-6">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm font-medium text-emerald-900">Filtres actifs:</span>
              {filters.agent && (
                <span className="px-3 py-1 bg-white rounded-full text-sm text-emerald-700 border border-emerald-200">
                  Agent: {filters.agent}
                </span>
              )}
              {filters.period && (
                <span className="px-3 py-1 bg-white rounded-full text-sm text-emerald-700 border border-emerald-200">
                  Période: {filters.period}
                </span>
              )}
              {filters.zone && (
                <span className="px-3 py-1 bg-white rounded-full text-sm text-emerald-700 border border-emerald-200">
                  Zone: {filters.zone}
                </span>
              )}
              {filters.status && (
                <span className="px-3 py-1 bg-white rounded-full text-sm text-emerald-700 border border-emerald-200">
                  Statut: {filters.status}
                </span>
              )}
            </div>
          </div>
        )}

        {/* KPI Cards */}
        <KPICards />

        {/* Charts Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          <VaccinationChart />
          <RegionalChart />
        </div>

        {/* Coverage Chart */}
        <CoverageChart />

        {/* Performance Analysis */}
        <PerformanceAnalysis />

        {/* Mission Reports Table */}
        <MissionReportsTable />
      </div>
    </div>
  );
}