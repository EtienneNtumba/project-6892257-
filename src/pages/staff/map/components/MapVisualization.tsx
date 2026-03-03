import { useState } from 'react';
import { mapRegions } from '../../../../mocks/mapData';

export default function MapVisualization() {
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);

  const getStatusBadge = (status: string) => {
    const badges = {
      good: 'bg-emerald-100 text-emerald-700',
      medium: 'bg-amber-100 text-amber-700',
      low: 'bg-red-100 text-red-700'
    };
    return badges[status as keyof typeof badges] || badges.good;
  };

  const getStatusText = (status: string) => {
    const texts = {
      good: 'Excellent',
      medium: 'Moyen',
      low: 'Faible'
    };
    return texts[status as keyof typeof texts] || 'Bon';
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Carte des Interventions</h2>
      
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Map Visualization */}
        <div className="lg:col-span-2">
          <div className="relative bg-gradient-to-br from-blue-50 to-emerald-50 rounded-xl p-8 h-[600px]">
            {/* World Map Background */}
            <div className="absolute inset-0 opacity-10">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <path d="M20,40 Q30,35 40,40 T60,40 Q70,45 80,40" stroke="#1f2937" strokeWidth="0.5" fill="none" />
                <path d="M25,50 Q35,48 45,52 T65,50 Q75,53 85,50" stroke="#1f2937" strokeWidth="0.5" fill="none" />
                <path d="M30,60 Q40,58 50,62 T70,60 Q80,63 90,60" stroke="#1f2937" strokeWidth="0.5" fill="none" />
              </svg>
            </div>

            {/* Region Markers */}
            {mapRegions.map((region) => (
              <div
                key={region.id}
                className="absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 hover:scale-110"
                style={{
                  left: `${region.coordinates.x}%`,
                  top: `${region.coordinates.y}%`
                }}
                onMouseEnter={() => setSelectedRegion(region.id)}
                onMouseLeave={() => setSelectedRegion(null)}
              >
                {/* Pulse Animation */}
                <div className="absolute inset-0 rounded-full animate-ping opacity-20" style={{ backgroundColor: region.color }}></div>
                
                {/* Main Marker */}
                <div 
                  className="relative w-12 h-12 rounded-full flex items-center justify-center shadow-lg border-4 border-white"
                  style={{ backgroundColor: region.color }}
                >
                  <span className="text-white font-bold text-sm">{region.agents}</span>
                </div>

                {/* Tooltip */}
                {selectedRegion === region.id && (
                  <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 bg-white rounded-lg shadow-xl p-4 w-64 z-10 border border-gray-200">
                    <h3 className="font-semibold text-gray-900 mb-2">{region.name}</h3>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Agents:</span>
                        <span className="font-medium text-gray-900">{region.agents}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Missions:</span>
                        <span className="font-medium text-gray-900">{region.missions}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Enfants vaccinés:</span>
                        <span className="font-medium text-gray-900">{region.childrenVaccinated.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center pt-2 border-t border-gray-100">
                        <span className="text-gray-600">Taux de couverture:</span>
                        <span className="font-bold text-lg" style={{ color: region.color }}>{region.coverageRate}%</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Legend */}
          <div className="flex items-center justify-center gap-6 mt-4">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-emerald-500"></div>
              <span className="text-sm text-gray-600">Excellent (&gt;90%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-amber-500"></div>
              <span className="text-sm text-gray-600">Moyen (80-90%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-red-500"></div>
              <span className="text-sm text-gray-600">Faible (&lt;80%)</span>
            </div>
          </div>
        </div>

        {/* Region List */}
        <div className="space-y-3">
          <h3 className="font-semibold text-gray-900 mb-4">Régions d'Intervention</h3>
          {mapRegions.map((region) => (
            <div
              key={region.id}
              className={`p-4 rounded-lg border-2 transition-all cursor-pointer ${
                selectedRegion === region.id
                  ? 'border-emerald-500 bg-emerald-50'
                  : 'border-gray-100 bg-white hover:border-emerald-200'
              }`}
              onMouseEnter={() => setSelectedRegion(region.id)}
              onMouseLeave={() => setSelectedRegion(null)}
            >
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-medium text-gray-900">{region.name}</h4>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBadge(region.status)}`}>
                  {getStatusText(region.status)}
                </span>
              </div>
              <div className="text-sm text-gray-600 mb-2">
                {region.countries.join(', ')}
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500">{region.agents} agents</span>
                <span className="text-sm font-bold" style={{ color: region.color }}>
                  {region.coverageRate}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}