import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useTranslation } from 'react-i18next';

export default function RegisterPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { register } = useAuth();
  const [formData, setFormData] = useState({ accountType: 'user', firstName: '', lastName: '', email: '', phone: '', country: '', region: '', password: '', confirmPassword: '', acceptTerms: false });
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setError('');
    if (formData.password !== formData.confirmPassword) { setError('Les mots de passe ne correspondent pas.'); return; }
    if (formData.password.length < 6) { setError('Le mot de passe doit contenir au moins 6 caractères.'); return; }
    setLoading(true);
    const success = await register({ email: formData.email, firstName: formData.firstName, lastName: formData.lastName, role: formData.accountType as 'user' | 'staff', phone: formData.phone, country: formData.country }, formData.password);
    console.log({success})
    setLoading(false);
    if (!success) { setError("L'inscription a échoué. Cet email est peut-être déjà utilisé."); return; }
    navigate(formData.accountType === 'staff' ? '/staff' : '/user/profile');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-emerald-50 flex items-center justify-center px-6 py-12">
      <div className="max-w-2xl w-full">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center space-x-3 cursor-pointer">
            <div className="w-12 h-12 bg-teal-500 rounded-lg flex items-center justify-center"><i className="ri-hospital-line text-2xl text-white"></i></div>
            <div className="text-left"><h1 className="text-xl font-bold text-gray-900">Omics-Data-Solution Polio</h1><p className="text-xs text-gray-600">{t('nav.candidate')}</p></div>
          </Link>
        </div>
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8"><h2 className="text-3xl font-bold text-gray-900 mb-2">{t('register.title')}</h2><p className="text-gray-600">{t('register.subtitle')}</p></div>
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-lg">{error}</div>}
            <div><label className="block text-sm font-semibold text-gray-700 mb-2">{t('register.accountType')}</label>
              <select name="accountType" value={formData.accountType} onChange={handleChange} className="w-full px-4 py-3 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 cursor-pointer">
                <option value="user">{t('register.candidate')}</option><option value="staff">{t('register.staff')}</option>
              </select></div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><label className="block text-sm font-semibold text-gray-700 mb-2">{t('register.firstName')}</label><input type="text" name="firstName" value={formData.firstName} onChange={handleChange} className="w-full px-4 py-3 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500" placeholder={t('register.firstNamePlaceholder')} required /></div>
              <div><label className="block text-sm font-semibold text-gray-700 mb-2">{t('register.lastName')}</label><input type="text" name="lastName" value={formData.lastName} onChange={handleChange} className="w-full px-4 py-3 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500" placeholder={t('register.lastNamePlaceholder')} required /></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><label className="block text-sm font-semibold text-gray-700 mb-2">{t('register.email')}</label><input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-3 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500" placeholder={t('register.emailPlaceholder')} required /></div>
              <div><label className="block text-sm font-semibold text-gray-700 mb-2">{t('register.phone')}</label><input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full px-4 py-3 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500" placeholder={t('register.phonePlaceholder')} /></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><label className="block text-sm font-semibold text-gray-700 mb-2">{t('register.country')}</label>
                <select name="country" value={formData.country} onChange={handleChange} className="w-full px-4 py-3 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 cursor-pointer" required>
                  <option value="">{t('register.countryPlaceholder')}</option>
                  {['france','senegal','cotedivoire','cameroon','mali','burkina','niger','benin','togo','guinea','congo','drc','chad','car','gabon','madagascar','other'].map(c => <option key={c} value={c}>{t(`register.countries.${c}`)}</option>)}
                </select></div>
              <div><label className="block text-sm font-semibold text-gray-700 mb-2">{t('register.region')}</label><input type="text" name="region" value={formData.region} onChange={handleChange} className="w-full px-4 py-3 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500" placeholder={t('register.regionPlaceholder')} /></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><label className="block text-sm font-semibold text-gray-700 mb-2">{t('register.password')}</label><input type="password" name="password" value={formData.password} onChange={handleChange} className="w-full px-4 py-3 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500" placeholder={t('register.passwordPlaceholder')} required /></div>
              <div><label className="block text-sm font-semibold text-gray-700 mb-2">{t('register.confirmPassword')}</label><input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} className="w-full px-4 py-3 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500" placeholder={t('register.confirmPasswordPlaceholder')} required /></div>
            </div>
            <div><label className="flex items-start cursor-pointer"><input type="checkbox" name="acceptTerms" checked={formData.acceptTerms} onChange={handleChange} className="w-4 h-4 text-teal-600 border-gray-300 rounded mt-1 cursor-pointer" required /><span className="ml-2 text-sm text-gray-700">{t('register.terms')}</span></label></div>
            <button type="submit" disabled={loading} className="w-full px-6 py-3 text-base font-semibold text-white bg-teal-600 rounded-lg hover:bg-teal-700 transition-all shadow-lg disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer">
              {loading ? 'Inscription...' : t('register.submit')}
            </button>
          </form>
          <div className="mt-6 text-center"><p className="text-sm text-gray-600">{t('register.hasAccount')}{' '}<Link to="/login" className="font-semibold text-teal-600 hover:text-teal-700 cursor-pointer">{t('register.login')}</Link></p></div>
        </div>
      </div>
    </div>
  );
}
