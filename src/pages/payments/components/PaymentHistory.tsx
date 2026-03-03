
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { paymentHistory } from '../../../mocks/payments';

export default function PaymentHistory() {
  const { t } = useTranslation();
  const [statusFilter, setStatusFilter] = useState('all');
  const [periodFilter, setPeriodFilter] = useState('all');

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString(undefined, {
      day: '2-digit', month: '2-digit', year: 'numeric'
    });
  };

  const getStatusBadge = (status: string) => {
    const statusConfig: Record<string, { label: string; color: string }> = {
      paid: { label: t('payments.status.paid'), color: 'bg-[#2D6A2E]/10 text-[#2D6A2E]' },
      pending: { label: t('payments.status.pending'), color: 'bg-yellow-100 text-yellow-800' },
      processing: { label: t('payments.status.processing'), color: 'bg-blue-100 text-blue-800' }
    };
    const config = statusConfig[status] || statusConfig.paid;
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-medium ${config.color}`}>
        {config.label}
      </span>
    );
  };

  const filteredPayments = paymentHistory.filter(payment => {
    if (statusFilter !== 'all' && payment.status !== statusFilter) return false;
    if (periodFilter !== 'all') {
      const year = new Date(payment.date).getFullYear().toString();
      if (year !== periodFilter) return false;
    }
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-1">{t('payments.historyTitle')}</h2>
              <p className="text-sm text-gray-600">{t('payments.historySubtitle')}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <select
                value={periodFilter}
                onChange={(e) => setPeriodFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#2D6A2E] cursor-pointer"
              >
                <option value="all">{t('payments.allPeriods')}</option>
                <option value="2024">2024</option>
                <option value="2023">2023</option>
              </select>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#2D6A2E] cursor-pointer"
              >
                <option value="all">{t('payments.allStatuses')}</option>
                <option value="paid">{t('payments.status.paid')}</option>
                <option value="pending">{t('payments.status.pending')}</option>
                <option value="processing">{t('payments.status.processing')}</option>
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">{t('payments.date')}</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">{t('payments.reference')}</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">{t('payments.period')}</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">{t('payments.amount')}</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">{t('payments.status')}</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">{t('payments.method')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredPayments.map((payment) => (
                <tr key={payment.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{formatDate(payment.date)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{payment.reference}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{payment.period}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-[#2D6A2E]">{formatCurrency(payment.amount)}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{getStatusBadge(payment.status)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{payment.method}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredPayments.length === 0 && (
          <div className="p-12 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-file-list-line text-3xl text-gray-400"></i>
            </div>
            <p className="text-gray-600">{t('payments.noPayments')}</p>
          </div>
        )}
      </div>
    </div>
  );
}
