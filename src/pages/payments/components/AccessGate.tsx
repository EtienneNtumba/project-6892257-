
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

interface AccessGateProps {
  onAccessGranted: () => void;
}

const ACCESS_CODE = 'OMS2024';

export default function AccessGate({ onAccessGranted }: AccessGateProps) {
  const { t } = useTranslation();
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [isShaking, setIsShaking] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code === ACCESS_CODE) {
      try {
        sessionStorage.setItem('payments_access', 'granted');
        onAccessGranted();
      } catch (err) {
        console.error('Failed to write to sessionStorage:', err);
        setError('Une erreur interne est survenue. Veuillez réessayer plus tard.');
      }
    } else {
      setError(t('payments.accessError'));
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 600);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#2D6A2E]/5 via-white to-[#B8860B]/5 flex items-center justify-center px-4">
      <div className={`bg-white rounded-lg shadow-xl max-w-md w-full p-10 transition-transform ${isShaking ? 'animate-shake' : ''}`}>
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-br from-[#2D6A2E] to-[#3A7D32] rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-lg">
            <i className="ri-lock-line text-4xl text-white"></i>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">{t('payments.accessTitle')}</h2>
          <p className="text-sm text-gray-600 leading-relaxed">{t('payments.accessDesc')}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="access-code" className="block text-sm font-medium text-gray-700 mb-2">
              {t('payments.accessCode')}
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <i className="ri-key-2-line text-lg text-gray-400"></i>
              </div>
              <input
                id="access-code"
                type="password"
                value={code}
                onChange={(e) => { setCode(e.target.value); setError(''); }}
                placeholder={t('payments.accessPlaceholder')}
                className={`w-full pl-12 pr-4 py-3.5 border rounded-lg text-sm focus:outline-none focus:ring-2 transition-colors ${
                  error ? 'border-red-400 focus:ring-red-300' : 'border-gray-300 focus:ring-[#2D6A2E]/40 focus:border-[#2D6A2E]'
                }`}
                autoFocus
              />
            </div>
            {error && (
              <div className="flex items-center gap-2 mt-2.5 text-red-600">
                <i className="ri-error-warning-line text-sm"></i>
                <p className="text-xs font-medium">{error}</p>
              </div>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-[#2D6A2E] to-[#3A7D32] text-white py-3.5 px-6 rounded-lg font-semibold hover:from-[#3A7D32] hover:to-[#2D6A2E] transition-all shadow-md hover:shadow-lg whitespace-nowrap cursor-pointer text-sm"
          >
            <span className="flex items-center justify-center gap-2">
              <i className="ri-shield-check-line text-lg"></i>
              {t('payments.accessVerify')}
            </span>
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-gray-100 text-center">
          <p className="text-xs text-gray-500 leading-relaxed">
            <i className="ri-information-line text-sm align-middle mr-1"></i>
            {t('payments.accessInfo')}
          </p>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes shake {
            0%, 100% { transform: translateX(0); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-6px); }
            20%, 40%, 60%, 80% { transform: translateX(6px); }
          }
          .animate-shake { animation: shake 0.5s ease-in-out; }
        `
      }} />
    </div>
  );
}
