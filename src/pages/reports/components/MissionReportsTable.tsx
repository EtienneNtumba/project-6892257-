
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { missionReports } from '../../../mocks/reports';

export default function MissionReportsTable() {
  const { t } = useTranslation();
  const [statusFilter, setStatusFilter] = useState('tous');

  const filteredReports = statusFilter === 'tous'
    ? missionReports
    : missionReports.filter(report => report.status === statusFilter);

  const getStatusBadge = (status: string) => {
    const styles = {
      'approuvé': 'bg-green-100 text-green-800',
      'en révision': 'bg-yellow-100 text-yellow-800',
      'soumis': 'bg-blue-100 text-blue-800'
    };
    return styles[status as keyof typeof styles] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <h2 className="text-xl font-bold text-gray-900">{t('reports.missionReports')}</h2>
        <div className="flex gap-2">
          <button
            onClick={() => setStatusFilter('tous')}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
              statusFilter === 'tous'
                ? 'bg-[#2D6A2E] text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {t('reports.all')}
          </button>
          <button
            onClick={() => setStatusFilter('approuvé')}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
              statusFilter === 'approuvé'
                ? 'bg-[#2D6A2E] text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {t('reports.approved')}
          </button>
          <button
            onClick={() => setStatusFilter('en révision')}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
              statusFilter === 'en révision'
                ? 'bg-[#2D6A2E] text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {t('reports.inReview')}
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">{t('reports.reference')}</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">{t('reports.date')}</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">{t('reports.missions')}</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">{t('reports.region')}</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">{t('reports.children')}</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">{t('reports.coverage')}</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">{t('reports.status')}</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">{t('reports.action')}</th>
            </tr>
          </thead>
          <tbody>
            {filteredReports.map((report) => (
              <tr key={report.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                <td className="py-3 px-4 text-sm font-medium text-gray-900">{report.id}</td>
                <td className="py-3 px-4 text-sm text-gray-600">
                  {new Date(report.date).toLocaleDateString()}
                </td>
                <td className="py-3 px-4 text-sm text-gray-900">{report.title}</td>
                <td className="py-3 px-4 text-sm text-gray-600">{report.region}</td>
                <td className="py-3 px-4 text-sm text-gray-900">{report.children.toLocaleString()}</td>
                <td className="py-3 px-4 text-sm font-medium text-[#2D6A2E]">{report.coverage}%</td>
                <td className="py-3 px-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${getStatusBadge(report.status)}`}>
                    {report.status.charAt(0).toUpperCase() + report.status.slice(1)}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <button className="w-8 h-8 flex items-center justify-center text-[#2D6A2E] hover:bg-[#2D6A2E]/10 rounded-lg transition-colors cursor-pointer">
                    <i className="ri-download-line text-lg"></i>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
