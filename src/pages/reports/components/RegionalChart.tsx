
import { useTranslation } from 'react-i18next';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { regionalDistribution } from '../../../mocks/reports';

const COLORS = ['#2D6A2E', '#3A7D32', '#4A9D42', '#C49A1A', '#D4A72C'];

export default function RegionalChart() {
  const { t } = useTranslation();
  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-8">
      <h2 className="text-xl font-bold text-gray-900 mb-6">{t('reports.regionalDistribution')}</h2>
      <ResponsiveContainer width="100%" height={350}>
        <PieChart>
          <Pie
            data={regionalDistribution}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ region, percentage }) => `${region}: ${percentage}%`}
            outerRadius={100}
            fill="#8884d8"
            dataKey="value"
          >
            {regionalDistribution.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
            formatter={(value: number) => value.toLocaleString()}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
