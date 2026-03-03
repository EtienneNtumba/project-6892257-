
import { useTranslation } from 'react-i18next';
import { payslips } from '../../../mocks/payments';

export default function PayslipsList() {
  const { t } = useTranslation();

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString(undefined, {
      day: 'numeric', month: 'long', year: 'numeric'
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-[#B8860B]/5 to-[#C49A1A]/5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-[#B8860B]/10 rounded-lg flex items-center justify-center">
              <i className="ri-file-text-line text-xl text-[#B8860B]"></i>
            </div>
            <h2 className="text-2xl font-bold text-gray-900">{t('payments.payslipsTitle')}</h2>
          </div>
          <p className="text-sm text-gray-600">{t('payments.payslipsSubtitle')}</p>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {payslips.map((payslip) => (
              <div
                key={payslip.id}
                className="border border-gray-200 rounded-lg p-5 hover:shadow-lg hover:border-[#B8860B]/30 transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-[#B8860B]/10 rounded-lg flex items-center justify-center">
                    <i className="ri-file-pdf-line text-2xl text-[#B8860B]"></i>
                  </div>
                  <span className="px-2 py-1 bg-[#2D6A2E]/10 text-[#2D6A2E] text-xs font-medium rounded-full">
                    {t('payments.available')}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-gray-900 mb-2">{payslip.month}</h3>
                <p className="text-xs text-gray-500 mb-3">{t('payments.issuedOn')} {formatDate(payslip.date)}</p>

                <div className="space-y-2 mb-4 pb-4 border-b border-gray-100">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">{t('payments.grossAmount')}</span>
                    <span className="font-semibold text-gray-900">{formatCurrency(payslip.grossAmount)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">{t('payments.netAmount')}</span>
                    <span className="font-bold text-[#2D6A2E]">{formatCurrency(payslip.netAmount)}</span>
                  </div>
                </div>

                <button
                  className="w-full bg-gradient-to-r from-[#2D6A2E] to-[#3A7D32] text-white py-2.5 px-4 rounded-lg font-medium hover:from-[#3A7D32] hover:to-[#2D6A2E] transition-all flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
                >
                  <i className="ri-download-2-line text-lg"></i>
                  {t('payments.downloadPDF')}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
