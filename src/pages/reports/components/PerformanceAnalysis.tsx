
import { useTranslation } from 'react-i18next';
import { performanceByZone, periodComparison } from '../../../mocks/reports';

export default function PerformanceAnalysis() {
  const { t } = useTranslation();

  const getTrendIcon = (trend: string) => {
    if (trend === 'up') return 'ri-arrow-up-line text-green-600';
    if (trend === 'down') return 'ri-arrow-down-line text-red-600';
    return 'ri-subtract-line text-gray-600';
  };

  return (
    <div className="space-y-8">
      {/* Comparaison par période */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">{t('reports.periodComparison')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-[#2D6A2E] to-[#3A7D32] rounded-lg p-6 text-white">
            <p className="text-sm opacity-90 mb-2">{periodComparison.currentPeriod.label}</p>
            <p className="text-3xl font-bold mb-4">{periodComparison.currentPeriod.vaccinations.toLocaleString()}</p>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="opacity-90">{t('reports.missions')}:</span>
                <span className="font-semibold">{periodComparison.currentPeriod.missions}</span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-90">{t('reports.coverage')}:</span>
                <span className="font-semibold">{periodComparison.currentPeriod.coverage}%</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#C49A1A] to-[#D4A72C] rounded-lg p-6 text-white">
            <p className="text-sm opacity-90 mb-2">{periodComparison.previousPeriod.label}</p>
            <p className="text-3xl font-bold mb-4">{periodComparison.previousPeriod.vaccinations.toLocaleString()}</p>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="opacity-90">{t('reports.missions')}:</span>
                <span className="font-semibold">{periodComparison.previousPeriod.missions}</span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-90">{t('reports.coverage')}:</span>
                <span className="font-semibold">{periodComparison.previousPeriod.coverage}%</span>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-6">
            <p className="text-sm text-gray-600 mb-2">{t('reports.growth')}</p>
            <div className="space-y-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <i className="ri-arrow-up-line text-green-600"></i>
                  <span className="text-2xl font-bold text-green-600">+{periodComparison.growth.vaccinations}%</span>
                </div>
                <p className="text-xs text-gray-600">{t('reports.vaccinations')}</p>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <i className="ri-arrow-up-line text-green-600"></i>
                  <span className="text-2xl font-bold text-green-600">+{periodComparison.growth.missions}%</span>
                </div>
                <p className="text-xs text-gray-600">{t('reports.missions')}</p>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <i className="ri-arrow-up-line text-green-600"></i>
                  <span className="text-2xl font-bold text-green-600">+{periodComparison.growth.coverage}%</span>
                </div>
                <p className="text-xs text-gray-600">{t('reports.coverage')}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Performance par zone */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">{t('reports.performanceByZone')}</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">{t('reports.zone')}</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">{t('reports.missions')}</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">{t('reports.childrenVaccinated')}</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">{t('reports.coverage')}</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">{t('reports.trend')}</th>
              </tr>
            </thead>
            <tbody>
              {performanceByZone.map((zone, index) => (
                <tr key={index} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="py-3 px-4 text-sm font-medium text-gray-900">{zone.zone}</td>
                  <td className="py-3 px-4 text-sm text-gray-600">{zone.missions}</td>
                  <td className="py-3 px-4 text-sm text-gray-900">{zone.vaccinated.toLocaleString()}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-[100px]">
                        <div
                          className="bg-gradient-to-r from-[#2D6A2E] to-[#C49A1A] h-2 rounded-full"
                          style={{ width: `${zone.coverage}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium text-gray-900">{zone.coverage}%</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <i className={`${getTrendIcon(zone.trend)} text-xl`}></i>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
