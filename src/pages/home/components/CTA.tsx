import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function CTA() {
  const { t } = useTranslation();

  return (
    <section className="py-24 bg-gradient-to-br from-teal-600 via-teal-500 to-emerald-500">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-12 md:p-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            {t('cta.title')}
          </h2>
          <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed">
            {t('cta.subtitle')}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              to="/jobs"
              className="px-8 py-4 text-base font-semibold text-teal-600 bg-white rounded-lg hover:bg-gray-50 transition-all transform hover:scale-105 shadow-xl whitespace-nowrap cursor-pointer"
            >
              {t('cta.viewJobs')}
            </Link>
            <button className="px-8 py-4 text-base font-semibold text-white bg-white/20 backdrop-blur-sm rounded-lg hover:bg-white/30 transition-all whitespace-nowrap cursor-pointer">
              {t('cta.contact')}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}