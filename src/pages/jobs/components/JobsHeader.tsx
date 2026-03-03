
import { useTranslation } from 'react-i18next';

export default function JobsHeader() {
  const { t } = useTranslation();
  return (
    <div className="pt-32 pb-16 bg-gradient-to-br from-teal-600 to-emerald-600">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
          {t('jobs.title')}
        </h1>
        <p className="text-xl text-white/90 max-w-3xl mx-auto">
          {t('jobs.subtitle')}
        </p>
      </div>
    </div>
  );
}
