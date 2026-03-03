import { useTranslation } from 'react-i18next';
import { kpiStats } from '../../../mocks/reports';

export default function KPICards() {
  const { t } = useTranslation();

  const kpis = [
    {
      label: t('reports.kpi.completedMissions'),
      value: kpiStats.missionsCompleted.toLocaleString(),
      icon: 'ri-checkbox-circle-line',
      color: 'from-[#2D6A2E] to-[#3A7D32]'
    },
    {
      label: t('reports.kpi.childrenVaccinated'),
      value: kpiStats.childrenVaccinated.toLocaleString(),
      icon: 'ri-heart-pulse-line',
      color: 'from-[#C49A1A] to-[#D4A72C]'
    },
    {
      label: t('reports.kpi.coverageRate'),
      value: `${kpiStats.coverageRate}%`,
      icon: 'ri-pie-chart-line',
      color: 'from-[#2D6A2E] to-[#3A7D32]'
    },
    {
      label: t('reports.kpi.fieldHours'),
      value: kpiStats.fieldHours.toLocaleString(),
      icon: 'ri-time-line',
      color: 'from-[#C49A1A] to-[#D4A72C]'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {kpis.map((kpi, index) => (
        <div
          key={index}
          className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
        >
          <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${kpi.color} flex items-center justify-center mb-4`}>
            <i className={`${kpi.icon} text-2xl text-white`}></i>
          </div>
          <p className="text-gray-600 text-sm mb-1">{kpi.label}</p>
          <p className="text-3xl font-bold text-gray-900">{kpi.value}</p>
        </div>
      ))}
    </div>
  );
}