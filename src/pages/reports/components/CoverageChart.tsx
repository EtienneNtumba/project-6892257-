
import { useTranslation } from 'react-i18next';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { coverageProgression } from '../../../mocks/reports';

export default function CoverageChart() {
  const { t } = useTranslation();
  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-8">
      <h2 className="text-xl font-bold text-gray-900 mb-6">{t('reports.coverageProgression')}</h2>
      <ResponsiveContainer width="100%" height={350}>
        <AreaChart data={coverageProgression}>
          <defs>
            <linearGradient id="colorCoverage" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#2D6A2E" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#2D6A2E" stopOpacity={0.1}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="month" stroke="#6b7280" />
          <YAxis stroke="#6b7280" domain={[85, 100]} />
          <Tooltip
            contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
            formatter={(value: number) => `${value}%`}
          />
          <Area
            type="monotone"
            dataKey="coverage"
            stroke="#2D6A2E"
            strokeWidth={3}
            fillOpacity={1}
            fill="url(#colorCoverage)"
            name={t('reports.coverageRate')}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
