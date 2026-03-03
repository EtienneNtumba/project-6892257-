
import { useTranslation } from 'react-i18next';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { monthlyVaccinations } from '../../../mocks/reports';

export default function VaccinationChart() {
  const { t } = useTranslation();
  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-8">
      <h2 className="text-xl font-bold text-gray-900 mb-6">{t('reports.monthlyEvolution')}</h2>
      <ResponsiveContainer width="100%" height={350}>
        <BarChart data={monthlyVaccinations}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="month" stroke="#6b7280" />
          <YAxis stroke="#6b7280" />
          <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
          <Legend />
          <Bar dataKey="vaccinations" fill="#2D6A2E" name={t('reports.vaccinationsDone')} radius={[8, 8, 0, 0]} />
          <Bar dataKey="target" fill="#C49A1A" name={t('reports.objective')} radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
