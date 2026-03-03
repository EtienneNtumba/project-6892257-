import RegionalStats from './components/RegionalStats';
import MapVisualization from './components/MapVisualization';
import RegionalComparison from './components/RegionalComparison';

export default function StaffMapPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Cartographie des Interventions</h1>
          <p className="text-gray-600">Vue d'ensemble géographique des opérations de vaccination contre la polio</p>
        </div>

        {/* Stats */}
        <RegionalStats />

        {/* Map */}
        <MapVisualization />

        {/* Regional Comparison */}
        <div className="mt-8">
          <RegionalComparison />
        </div>
      </div>
    </div>
  );
}