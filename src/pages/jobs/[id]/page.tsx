
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { getJobs } from '../../../store/jobsStore';
import Navbar from '../../home/components/Navbar';
import Footer from '../../home/components/Footer';
import { useAuth } from '../../../contexts/AuthContext';
import { useState } from 'react';

export default function JobDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { user } = useAuth();
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);

  const jobs = getJobs();
  const job = jobs.find(j => j.id === id);

  if (!job) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-4xl mx-auto px-6 py-20 text-center">
          <i className="ri-error-warning-line text-6xl text-gray-300 mb-4"></i>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{t('jobs.notFound')}</h1>
          <button
            onClick={() => navigate('/jobs')}
            className="px-6 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors font-semibold whitespace-nowrap cursor-pointer"
          >
            {t('jobs.backToJobs')}
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  const handleApply = () => {
    if (!user) {
      setShowLoginPrompt(true);
      return;
    }
    if (user.role === 'staff') {
      return;
    }
    navigate(`/user/apply/${job.id}`);
  };

  const responsibilities = job.responsibilities
    ? job.responsibilities.split('\n').filter(r => r.trim())
    : [];

  const profileLines = job.profile
    ? job.profile.split('\n').filter(p => p.trim())
    : [];

  const benefitLines = job.benefits
    ? job.benefits.split('\n').filter(b => b.trim())
    : [];

  const statusColor = job.status === 'urgent'
    ? 'bg-red-500 text-white'
    : 'bg-white/20 text-white';

  const statusLabel = job.status === 'urgent'
    ? t('jobs.urgent')
    : t('jobs.status.open');

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-5xl mx-auto px-6 py-12">
        {/* Retour */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-teal-600 hover:text-teal-700 mb-8 font-medium cursor-pointer text-sm"
        >
          <i className="ri-arrow-left-line"></i>
          <span>{t('jobs.backToJobs')}</span>
        </button>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {/* Hero de l'offre */}
          <div className="bg-gradient-to-r from-teal-600 to-emerald-600 px-8 py-10 text-white">
            <div className="flex items-start justify-between mb-5">
              <div className="flex-1">
                <h1 className="text-3xl font-bold mb-3">{job.title}</h1>
                <div className="flex flex-wrap items-center gap-4 text-sm opacity-90">
                  <span className="flex items-center gap-1.5">
                    <i className="ri-map-pin-line"></i>
                    {job.location}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <i className="ri-time-line"></i>
                    {job.type}{job.duration ? ` · ${job.duration}` : ''}
                  </span>
                  {job.salaryMin && job.salaryMax && (
                    <span className="flex items-center gap-1.5">
                      <i className="ri-money-dollar-circle-line"></i>
                      {Number(job.salaryMin).toLocaleString()}€ – {Number(job.salaryMax).toLocaleString()}€/mois
                    </span>
                  )}
                </div>
              </div>
              <span className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap ${statusColor}`}>
                {statusLabel}
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white rounded-lg text-xs font-medium">
                {job.category}
              </span>
              {job.level && (
                <span className="px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white rounded-lg text-xs font-medium">
                  {job.level}
                </span>
              )}
              {job.experience && (
                <span className="px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white rounded-lg text-xs font-medium">
                  <i className="ri-user-star-line mr-1"></i>{job.experience}
                </span>
              )}
              <span className="px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white rounded-lg text-xs font-medium">
                <i className="ri-map-line mr-1"></i>{job.region}
              </span>
            </div>
          </div>

          <div className="px-8 py-10 space-y-10">

            {/* Description */}
            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                <i className="ri-file-text-line text-teal-600"></i>
                {t('jobs.detail.jobDescription')}
              </h2>
              <p className="text-gray-600 leading-relaxed">{job.description}</p>
            </section>

            {/* Responsabilités */}
            {responsibilities.length > 0 && (
              <section>
                <h2 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <i className="ri-list-check-2 text-teal-600"></i>
                  {t('jobs.detail.mainResponsibilities')}
                </h2>
                <div className="bg-teal-50 border-l-4 border-teal-500 p-5 rounded-r-xl">
                  <ul className="space-y-2">
                    {responsibilities.map((r, i) => (
                      <li key={i} className="flex items-start gap-2 text-gray-700 text-sm">
                        <i className="ri-checkbox-circle-fill text-teal-600 mt-0.5 flex-shrink-0"></i>
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            )}

            {/* Profil recherché */}
            {profileLines.length > 0 && (
              <section>
                <h2 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <i className="ri-user-star-line text-teal-600"></i>
                  {t('jobs.detail.profileSought')}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {profileLines.map((line, i) => (
                    <div key={i} className="flex items-start gap-2 bg-gray-50 p-4 rounded-xl text-sm text-gray-700">
                      <span className="text-teal-600 font-bold mt-0.5">•</span>
                      <span>{line}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Avantages */}
            {benefitLines.length > 0 && (
              <section>
                <h2 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <i className="ri-gift-line text-teal-600"></i>
                  {t('jobs.detail.whatWeOffer')}
                </h2>
                <div className="bg-gradient-to-br from-teal-50 to-emerald-50 p-6 rounded-xl">
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {benefitLines.map((b, i) => (
                      <li key={i} className="flex items-start gap-2 text-gray-700 text-sm">
                        <i className="ri-check-double-line text-teal-600 mt-0.5 flex-shrink-0"></i>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            )}

            {/* Pied de page de l'offre */}
            <div className="border-t border-gray-100 pt-8">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  {job.deadline && (
                    <>
                      <p className="text-xs text-gray-400 mb-0.5">{t('jobs.detail.deadline')}</p>
                      <p className="text-base font-bold text-gray-900">
                        {new Date(job.deadline).toLocaleDateString('fr-FR', {
                          day: 'numeric', month: 'long', year: 'numeric'
                        })}
                      </p>
                    </>
                  )}
                </div>
                {user?.role !== 'staff' && (
                  <button
                    onClick={handleApply}
                    className="flex items-center gap-2 px-8 py-3.5 bg-teal-600 text-white rounded-xl hover:bg-teal-700 transition-colors text-base font-semibold whitespace-nowrap cursor-pointer shadow-lg hover:shadow-xl"
                  >
                    <i className="ri-send-plane-fill"></i>
                    {t('jobs.applyNow')}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal connexion requise */}
      {showLoginPrompt && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-lock-line text-3xl text-teal-600"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{t('jobs.loginRequired')}</h3>
              <p className="text-gray-500 text-sm">{t('jobs.loginMessage')}</p>
            </div>
            <div className="flex flex-col gap-3">
              <button
                onClick={() => navigate('/login')}
                className="w-full px-6 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors font-semibold whitespace-nowrap cursor-pointer"
              >
                {t('auth.login')}
              </button>
              <button
                onClick={() => navigate('/register')}
                className="w-full px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-semibold whitespace-nowrap cursor-pointer"
              >
                {t('auth.createAccount')}
              </button>
              <button
                onClick={() => setShowLoginPrompt(false)}
                className="w-full px-6 py-3 text-gray-500 hover:text-gray-700 transition-colors font-medium whitespace-nowrap cursor-pointer"
              >
                {t('common.cancel')}
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
