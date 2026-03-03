import { useTranslation } from 'react-i18next';

export default function Features() {
  const { t } = useTranslation();

  const features = [
    {
      icon: 'ri-user-add-line',
      title: t('features.recruitment.title'),
      description: t('features.recruitment.desc'),
    },
    {
      icon: 'ri-graduation-cap-line',
      title: t('features.training.title'),
      description: t('features.training.desc'),
    },
    {
      icon: 'ri-secure-payment-line',
      title: t('features.payment.title'),
      description: t('features.payment.desc'),
    },
    {
      icon: 'ri-customer-service-2-line',
      title: t('features.support.title'),
      description: t('features.support.desc'),
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {t('features.title')}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl hover:shadow-xl transition-all duration-300 border border-gray-100"
            >
              <div className="w-14 h-14 bg-teal-500 rounded-xl flex items-center justify-center mb-6">
                <i className={`${feature.icon} text-2xl text-white`}></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                {feature.description}
              </p>
              <a href="#" className="text-teal-600 font-semibold hover:text-teal-700 inline-flex items-center cursor-pointer">
                {t('features.learnMore')}
                <i className="ri-arrow-right-line ml-2"></i>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}