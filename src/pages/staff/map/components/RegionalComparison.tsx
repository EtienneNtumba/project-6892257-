import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { regionalComparison } from '../../../../mocks/mapData';

export default function RegionalComparison() {
  const getTrendIcon = (trend: string) => {
    if (trend === 'up') return <i className="ri-arrow-up-line text-emerald-600"></i>;
    if (trend === 'down') return <i className="ri-arrow-down-line text-red-600"></i>;
    return <i className="ri-subtract-line text-gray-600"></i>;
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Comparaison Régionale par Trimestre</h2>
      
      <div className="mb-8">
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={regionalComparison}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="region" 
              tick={{ fontSize: 12 }}
              angle={-15}
              textAnchor="end"
              height={80}
            />
            <YAxis 
              domain={[70, 100]}
              tick={{ fontSize: 12 }}
              label={{ value: 'Taux de couverture (%)', angle: -90, position: 'insideLeft' }}
            />
            <Tooltip />
            <Legend />
            <Bar dataKey="q1" fill="#94a3b8" name="T1 2024" />
            <Bar dataKey="q2" fill="#64748b" name="T2 2024" />
            <Bar dataKey="q3" fill="#475569" name="T3 2024" />
            <Bar dataKey="q4" fill="#10b981" name="T4 2024" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {regionalComparison.map((region, index) => (
          <div key={index} className="p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-medium text-gray-900 text-sm">{region.region}</h4>
              {getTrendIcon(region.trend)}
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-emerald-600">{region.q4}%</span>
              <span className="text-xs text-gray-500">T4 2024</span>
            </div>
            <div className="mt-2 text-xs text-gray-600">
              Évolution: {region.q1}% → {region.q4}% 
              <span className={`ml-1 font-medium ${
                region.q4 > region.q1 ? 'text-emerald-600' : region.q4 < region.q1 ? 'text-red-600' : 'text-gray-600'
              }`}>
                ({region.q4 > region.q1 ? '+' : ''}{(region.q4 - region.q1).toFixed(1)}%)
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}