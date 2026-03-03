
import { useTranslation } from 'react-i18next';

export default function PaymentsHeader() {
  const { t } = useTranslation();
  return (
    <div className="bg-gradient-to-r from-[#2D6A2E] via-[#3A7D32] to-[#B8860B] text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 flex items-center justify-center">
            <i className="ri-wallet-3-line text-3xl"></i>
          </div>
          <h1 className="text-4xl font-bold">{t('payments.header.title')}</h1>
        </div>
        <p className="text-lg text-white/90 max-w-3xl">
          {t('payments.header.subtitle')}
        </p>
      </div>
    </div>
  );
}
