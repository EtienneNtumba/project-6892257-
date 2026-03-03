import { mapRegions } from '../../../../mocks/mapData';

export default function RegionalStats() {
  const totalAgents = mapRegions.reduce((sum, region) => sum + region.agents, 0);
  const totalMissions = mapRegions.reduce((sum, region) => sum + region.missions, 0);
  const totalChildren = mapRegions.reduce((sum, region) => sum + region.childrenVaccinated, 0);
  const avgCoverage = (mapRegions.reduce((sum, region) => sum + region.coverageRate, 0) / mapRegions.length).toFixed(1);

  const stats = [
    {
      label: 'Total Agents Déployés',
      value: totalAgents.toLocaleString(),
      icon: 'ri-team-line',
      color: 'text-emerald-600',
      bg: 'bg-emerald-50'
    },
    {
      label: 'Missions Actives',
      value: totalMissions.toLocaleString(),
      icon: 'ri-map-pin-line',
      color: 'text-blue-600',
      bg: 'bg-blue-50'
    },
    {
      label: 'Enfants Vaccinés',
      value: (totalChildren / 1000000).toFixed(1) + 'M',
      icon: 'ri-heart-pulse-line',
      color: 'text-rose-600',
      bg: 'bg-rose-50'
    },
    {
      label: 'Taux Moyen de Couverture',
      value: avgCoverage + '%',
      icon: 'ri-bar-chart-line',
      color: 'text-amber-600',
      bg: 'bg-amber-50'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, index) => (
        <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className={`w-12 h-12 ${stat.bg} rounded-lg flex items-center justify-center`}>
              <i className={`${stat.icon} text-xl ${stat.color}`}></i>
            </div>
          </div>
          <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
          <div className="text-sm text-gray-600">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}