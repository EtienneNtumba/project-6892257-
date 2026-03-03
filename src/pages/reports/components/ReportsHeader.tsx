
import { useTranslation } from 'react-i18next';

export default function ReportsHeader() {
  const { t } = useTranslation();
  return (
    <div className="bg-gradient-to-r from-[#2D6A2E] to-[#C49A1A] text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-4">{t('reports.title')}</h1>
        <p className="text-lg text-white/90 max-w-3xl">
          {t('reports.headerSubtitle')}
        </p>
      </div>
    </div>
  );
}
