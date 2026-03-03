import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full">
        <iframe
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          src="https://www.youtube.com/embed/jceELi0WRF4?autoplay=1&mute=1&loop=1&playlist=jceELi0WRF4&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1"
          title="Background video"
          allow="autoplay; encrypted-media"
          style={{ border: 'none' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-teal-900/30 via-emerald-900/40 to-teal-900/30"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-32 text-center w-full">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight">
          {t('hero.title')}
        </h1>
        <p className="text-xl md:text-2xl text-white/95 mb-12 max-w-3xl mx-auto leading-relaxed">
          {t('hero.subtitle')}
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
          <Link 
            to="/jobs"
            className="px-8 py-4 text-base font-semibold text-teal-600 bg-white rounded-lg hover:bg-gray-50 transition-all transform hover:scale-105 shadow-xl whitespace-nowrap cursor-pointer"
          >
            {t('hero.cta.primary')}
          </Link>
          <button className="px-8 py-4 text-base font-semibold text-white bg-white/20 backdrop-blur-sm rounded-lg hover:bg-white/30 transition-all whitespace-nowrap cursor-pointer">
            {t('hero.cta.secondary')}
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
            <div className="text-4xl font-bold text-white mb-2">2,847</div>
            <div className="text-sm text-white/80">{t('hero.stats.agents')}</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
            <div className="text-4xl font-bold text-white mb-2">24</div>
            <div className="text-sm text-white/80">{t('hero.stats.countries')}</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
            <div className="text-4xl font-bold text-white mb-2">1,293</div>
            <div className="text-sm text-white/80">{t('hero.stats.missions')}</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
            <div className="text-4xl font-bold text-white mb-2">8.2M</div>
            <div className="text-sm text-white/80">{t('hero.stats.vaccines')}</div>
          </div>
        </div>
      </div>
    </section>
  );
}