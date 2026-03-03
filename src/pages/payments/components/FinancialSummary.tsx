
import { useTranslation } from 'react-i18next';
import { financialSummary } from '../../../mocks/payments';

export default function FinancialSummary() {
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 mb-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6 border-t-4 border-[#2D6A2E]">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-[#2D6A2E]/10 rounded-lg flex items-center justify-center">
              <i className="ri-wallet-line text-2xl text-[#2D6A2E]"></i>
            </div>
          </div>
          <p className="text-sm text-gray-600 mb-1">{t('payments.currentBalance')}</p>
          <p className="text-3xl font-bold text-gray-900">{formatCurrency(financialSummary.currentBalance)}</p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border-t-4 border-[#B8860B]">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-[#B8860B]/10 rounded-lg flex items-center justify-center">
              <i className="ri-money-euro-circle-line text-2xl text-[#B8860B]"></i>
            </div>
          </div>
          <p className="text-sm text-gray-600 mb-1">{t('payments.totalEarned')}</p>
          <p className="text-3xl font-bold text-gray-900">{formatCurrency(financialSummary.totalEarned)}</p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border-t-4 border-[#3A7D32]">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-[#3A7D32]/10 rounded-lg flex items-center justify-center">
              <i className="ri-calendar-check-line text-2xl text-[#3A7D32]"></i>
            </div>
          </div>
          <p className="text-sm text-gray-600 mb-1">{t('payments.nextPayment')}</p>
          <p className="text-2xl font-bold text-gray-900">{formatCurrency(financialSummary.nextPayment.amount)}</p>
          <p className="text-xs text-gray-500 mt-1">{formatDate(financialSummary.nextPayment.date)}</p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border-t-4 border-[#C49A1A]">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-[#C49A1A]/10 rounded-lg flex items-center justify-center">
              <i className="ri-file-list-3-line text-2xl text-[#C49A1A]"></i>
            </div>
          </div>
          <p className="text-sm text-gray-600 mb-1">{t('payments.payslipsCount')}</p>
          <p className="text-3xl font-bold text-gray-900">{financialSummary.totalPayslips}</p>
        </div>
      </div>
    </div>
  );
}
