import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useTranslation } from 'react-i18next';
import { supabase } from '../../lib/supabase';

export default function LoginPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(''); setLoading(true);
    const success = await login(email, password);
    if (!success) { setError('Email ou mot de passe incorrect.'); setLoading(false); return; }
    const { data } = await supabase.auth.getSession();
    if (!data.session) { setLoading(false); return; }
    const { data: profile } = await supabase.from('profiles').select('role').eq('id', data.session.user.id).single();
    setLoading(false);
    navigate(profile?.role === 'staff' ? '/staff' : '/user/profile');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-emerald-50 flex items-center justify-center px-6 py-12">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center space-x-3 cursor-pointer">
            <div className="w-12 h-12 bg-teal-500 rounded-lg flex items-center justify-center"><i className="ri-hospital-line text-2xl text-white"></i></div>
            <div className="text-left"><h1 className="text-xl font-bold text-gray-900">OMS Polio</h1><p className="text-xs text-gray-600">{t('nav.candidate')}</p></div>
          </Link>
        </div>
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">{t('login.title')}</h2>
            <p className="text-gray-600">{t('login.subtitle')}</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-lg">{error}</div>}
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">{t('login.email')}</label>
              <input type="email" id="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full px-4 py-3 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all" placeholder={t('login.emailPlaceholder')} required />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">{t('login.password')}</label>
              <input type="password" id="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full px-4 py-3 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all" placeholder={t('login.passwordPlaceholder')} required />
            </div>
            <div className="flex items-center justify-between">
              <label className="flex items-center cursor-pointer"><input type="checkbox" className="w-4 h-4 text-teal-600 border-gray-300 rounded focus:ring-teal-500 cursor-pointer" /><span className="ml-2 text-sm text-gray-700">{t('login.rememberMe')}</span></label>
              <a href="#" className="text-sm font-semibold text-teal-600 hover:text-teal-700 cursor-pointer">{t('login.forgotPassword')}</a>
            </div>
            <button type="submit" disabled={loading} className="w-full px-6 py-3 text-base font-semibold text-white bg-teal-600 rounded-lg hover:bg-teal-700 transition-all shadow-lg disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer">
              {loading ? 'Connexion...' : t('login.submit')}
            </button>
          </form>
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">{t('login.noAccount')}{' '}<Link to="/register" className="font-semibold text-teal-600 hover:text-teal-700 cursor-pointer">{t('login.register')}</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
}
