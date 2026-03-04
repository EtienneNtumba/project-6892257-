import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useTranslation } from 'react-i18next';

export default function LoginPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { login } = useAuth();

  const [accountType, setAccountType] = useState<'user' | 'staff'>('user');
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(''); setLoading(true);
    const success = await login(email, password);
    setLoading(false);
    if (!success) { setError('Email ou mot de passe incorrect.'); return; }
    navigate(accountType === 'staff' ? '/staff' : '/user/profile');
  };

  const isStaff = accountType === 'staff';

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-emerald-50 flex items-center justify-center px-6 py-12">
      <div className="max-w-md w-full">

        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center space-x-3">
            <div className="w-12 h-12 bg-teal-500 rounded-lg flex items-center justify-center">
              <i className="ri-hospital-line text-2xl text-white"></i>
            </div>
            <div className="text-left">
              <h1 className="text-xl font-bold text-gray-900">Omics-Data-Solution Polio</h1>
              <p className="text-xs text-gray-500">Plateforme de recrutement</p>
            </div>
          </Link>
        </div>

        {/* Sélecteur de type de compte */}
        <div className="flex rounded-xl overflow-hidden border border-gray-200 mb-6 shadow-sm">
          <button
            onClick={() => setAccountType('user')}
            className={`flex-1 flex items-center justify-center gap-2 py-3.5 text-sm font-semibold transition-all cursor-pointer ${
              !isStaff
                ? 'bg-teal-600 text-white shadow-inner'
                : 'bg-white text-gray-500 hover:bg-gray-50'
            }`}
          >
            <i className="ri-user-line text-base"></i>
            Candidat
          </button>
          <button
            onClick={() => setAccountType('staff')}
            className={`flex-1 flex items-center justify-center gap-2 py-3.5 text-sm font-semibold transition-all cursor-pointer ${
              isStaff
                ? 'bg-emerald-700 text-white shadow-inner'
                : 'bg-white text-gray-500 hover:bg-gray-50'
            }`}
          >
            <i className="ri-shield-user-line text-base"></i>
            Staff OMS
          </button>
        </div>

        {/* Card */}
        <div className={`bg-white rounded-2xl shadow-xl overflow-hidden`}>
          {/* Bandeau coloré selon le type */}
          <div className={`h-2 w-full ${isStaff ? 'bg-emerald-700' : 'bg-teal-500'}`}></div>

          <div className="p-8">
            <div className="text-center mb-8">
              <div className={`w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3 ${
                isStaff ? 'bg-emerald-100' : 'bg-teal-100'
              }`}>
                <i className={`text-2xl ${
                  isStaff ? 'ri-shield-user-line text-emerald-700' : 'ri-user-line text-teal-600'
                }`}></i>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">
                {isStaff ? 'Espace Staff OMS' : 'Espace Candidat'}
              </h2>
              <p className="text-gray-500 text-sm mt-1">
                {isStaff
                  ? 'Accès réservé au personnel OMS autorisé'
                  : 'Accédez à votre espace personnel'}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-lg flex items-center gap-2">
                  <i className="ri-error-warning-line text-base flex-shrink-0"></i>
                  {error}
                </div>
              )}

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Adresse email
                </label>
                <div className="relative">
                  <i className="ri-mail-line absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
                  <input
                    type="email" value={email} onChange={e => setEmail(e.target.value)}
                    className={`w-full pl-10 pr-4 py-3 text-sm border rounded-lg focus:ring-2 focus:border-transparent transition-all ${
                      isStaff ? 'focus:ring-emerald-500' : 'focus:ring-teal-500'
                    } border-gray-300`}
                    placeholder="votre.email@exemple.com" required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Mot de passe
                </label>
                <div className="relative">
                  <i className="ri-lock-line absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
                  <input
                    type="password" value={password} onChange={e => setPassword(e.target.value)}
                    className={`w-full pl-10 pr-4 py-3 text-sm border rounded-lg focus:ring-2 focus:border-transparent transition-all ${
                      isStaff ? 'focus:ring-emerald-500' : 'focus:ring-teal-500'
                    } border-gray-300`}
                    placeholder="Votre mot de passe" required
                  />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-teal-600" />
                  <span className="text-sm text-gray-600">Se souvenir de moi</span>
                </label>
                <a href="#" className={`text-sm font-semibold cursor-pointer ${
                  isStaff ? 'text-emerald-700 hover:text-emerald-800' : 'text-teal-600 hover:text-teal-700'
                }`}>
                  Mot de passe oublié ?
                </a>
              </div>

              <button
                type="submit" disabled={loading}
                className={`w-full py-3 text-base font-semibold text-white rounded-lg transition-all shadow-lg disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer ${
                  isStaff
                    ? 'bg-emerald-700 hover:bg-emerald-800'
                    : 'bg-teal-600 hover:bg-teal-700'
                }`}
              >
                {loading
                  ? 'Connexion...'
                  : isStaff ? 'Accéder au tableau de bord' : 'Se connecter'
                }
              </button>
            </form>

            {/* Lien inscription — seulement pour candidats */}
            {!isStaff && (
              <div className="mt-6 text-center">
                <p className="text-sm text-gray-600">
                  Pas encore de compte ?{' '}
                  <Link to="/register" className="font-semibold text-teal-600 hover:text-teal-700 cursor-pointer">
                    Inscrivez-vous
                  </Link>
                </p>
              </div>
            )}

            {isStaff && (
              <div className="mt-5 p-3 bg-emerald-50 rounded-lg border border-emerald-100">
                <p className="text-xs text-emerald-700 text-center flex items-center justify-center gap-1">
                  <i className="ri-information-line"></i>
                  Accès restreint au personnel OMS habilité
                </p>
              </div>
            )}
          </div>
        </div>

        <p className="text-center text-xs text-gray-400 mt-6">
          © {new Date().getFullYear()} Omics-Data-Solution Polio — Plateforme de recrutement
        </p>
      </div>
    </div>
  );
}
