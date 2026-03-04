import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-teal-500 rounded-lg flex items-center justify-center">
                <i className="ri-hospital-line text-2xl text-white"></i>
              </div>
              <div>
                <h3 className="text-lg font-bold">Omics-Data-Solution Polio</h3>
                <p className="text-xs text-gray-400">{t('nav.candidate')}</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              {t('footer.tagline')}
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-4 uppercase tracking-wider">{t('footer.navigation')}</h4>
            <ul className="space-y-3">
              <li><Link to="/" className="text-sm text-gray-400 hover:text-white transition-colors cursor-pointer">{t('footer.home')}</Link></li>
              <li><Link to="/jobs" className="text-sm text-gray-400 hover:text-white transition-colors cursor-pointer">{t('footer.jobs')}</Link></li>
              <li><Link to="/dashboard" className="text-sm text-gray-400 hover:text-white transition-colors cursor-pointer">{t('footer.dashboard')}</Link></li>
              <li><Link to="/payments" className="text-sm text-gray-400 hover:text-white transition-colors cursor-pointer">{t('footer.payments')}</Link></li>
              <li><Link to="/reports" className="text-sm text-gray-400 hover:text-white transition-colors cursor-pointer">{t('footer.reports')}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-4 uppercase tracking-wider">{t('footer.resources')}</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-gray-400 hover:text-white transition-colors cursor-pointer">{t('footer.applicationGuide')}</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-white transition-colors cursor-pointer">{t('footer.faq')}</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-white transition-colors cursor-pointer">{t('footer.support')}</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-white transition-colors cursor-pointer">{t('footer.documentation')}</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-4 uppercase tracking-wider">{t('footer.contact')}</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <i className="ri-mail-line text-teal-500 mt-1"></i>
                <span className="text-sm text-gray-400">{t('footer.email')}</span>
              </li>
              <li className="flex items-start space-x-3">
                <i className="ri-phone-line text-teal-500 mt-1"></i>
                <span className="text-sm text-gray-400">{t('footer.phone')}</span>
              </li>
              <li className="flex items-start space-x-3">
                <i className="ri-map-pin-line text-teal-500 mt-1"></i>
                <span className="text-sm text-gray-400">{t('footer.address')}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-sm text-gray-400 mb-4 md:mb-0">
            {t('footer.copyright')}
          </p>
          <div className="flex items-center space-x-6">
            <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors cursor-pointer">{t('footer.privacy')}</a>
            <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors cursor-pointer">{t('footer.terms')}</a>
            <a href="https://readdy.ai/?ref=logo" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-400 hover:text-white transition-colors cursor-pointer">{t('footer.poweredBy')}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}