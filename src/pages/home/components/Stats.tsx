import { useTranslation } from 'react-i18next';

export default function Stats() {
  const { t } = useTranslation();

  const stats = [
    { value: '2,847', label: t('stats.activeAgents'), icon: 'ri-team-line' },
    { value: '24', label: t('stats.countriesCovered'), icon: 'ri-global-line' },
    { value: '1,293', label: t('stats.successfulMissions'), icon: 'ri-checkbox-circle-line' },
    { value: '8.2M', label: t('stats.vaccinesAdministered'), icon: 'ri-syringe-line' },
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-teal-50 to-emerald-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {t('stats.title')}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 text-center"
            >
              <div className="w-16 h-16 bg-teal-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className={`${stat.icon} text-3xl text-white`}></i>
              </div>
              <div className="text-5xl font-bold text-gray-900 mb-3">{stat.value}</div>
              <div className="text-base text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}