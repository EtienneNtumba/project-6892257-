import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useJobs } from '../../../store/jobsStore';
import Navbar from '../../home/components/Navbar';
import Footer from '../../home/components/Footer';
import { useAuth } from '../../../contexts/AuthContext';
import { useState } from 'react';

export default function JobDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { user } = useAuth();
  const { jobs, loading } = useJobs();
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);

  const job = jobs.find(j => String(j.id) === String(id));

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center py-32">
          <div className="w-12 h-12 border-4 border-teal-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-4xl mx-auto px-6 py-20 text-center">
          <i className="ri-error-warning-line text-6xl text-gray-300 mb-4"></i>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{t('jobs.notFound') || 'Offre non trouvée'}</h1>
          <button
            onClick={() => navigate('/jobs')}
            className="px-6 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors font-semibold cursor-pointer"
          >
            {t('jobs.backToJobs') || 'Retour aux offres'}
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  const handleApply = () => {
    if (!user) { setShowLoginPrompt(true); return; }
    navigate(`/user/apply/${job.id}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {showLoginPrompt && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Connexion requise</h3>
            <p className="text-gray-600 mb-6">Vous devez être connecté pour postuler à cette offre.</p>
            <div className="flex gap-3">
              <button onClick={() => navigate('/login')} className="flex-1 py-2.5 bg-teal-600 text-white rounded-lg font-semibold cursor-pointer hover:bg-teal-700">
                Se connecter
              </button>
              <button onClick={() => setShowLoginPrompt(false)} className="flex-1 py-2.5 border border-gray-300 text-gray-700 rounded-lg font-semibold cursor-pointer hover:bg-gray-50">
                Annuler
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Hero */}
      <div className="bg-gradient-to-r from-teal-600 to-emerald-600 text-white py-12">
        <div className="max-w-4xl mx-auto px-6">
          <button onClick={() => navigate('/jobs')} className="flex items-center gap-2 text-teal-100 hover:text-white mb-6 cursor-pointer text-sm">
            <i className="ri-arrow-left-line"></i> Retour aux offres
          </button>
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <div className="flex items-center gap-2 mb-3 flex-wrap">
                {(job as any).status === 'urgent' && (
                  <span className="px-3 py-1 bg-red-500 text-white text-xs font-bold rounded-full">URGENT</span>
                )}
                <span className="px-3 py-1 bg-white/20 text-white text-xs font-semibold rounded-full">{job.category}</span>
                <span className="px-3 py-1 bg-white/20 text-white text-xs font-semibold rounded-full">{job.type}</span>
              </div>
              <h1 className="text-3xl font-bold mb-2">{job.title}</h1>
              <div className="flex items-center gap-4 text-teal-100 text-sm flex-wrap">
                <span><i className="ri-map-pin-line mr-1"></i>{job.location}</span>
                <span><i className="ri-global-line mr-1"></i>{job.region}</span>
                {job.deadline && <span><i className="ri-calendar-line mr-1"></i>Limite: {job.deadline}</span>}
              </div>
            </div>
            <div className="text-right">
              {job.salary_range && (
                <p className="text-2xl font-bold">{job.salary_range}</p>
              )}
              {(job as any).salaryMin && (job as any).salaryMax && !job.salary_range && (
                <p className="text-2xl font-bold">{(job as any).salaryMin}–{(job as any).salaryMax} USD</p>
              )}
              <p className="text-teal-100 text-sm">par mois</p>
            </div>
          </div>
        </div>
      </div>

      {/* Contenu */}
      <div className="max-w-4xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Colonne principale */}
          <div className="lg:col-span-2 space-y-6">
            {job.description && (
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Description du poste</h2>
                <p className="text-gray-600 leading-relaxed whitespace-pre-line">{job.description}</p>
              </div>
            )}
            {(job as any).responsibilities && (
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Responsabilités</h2>
                <p className="text-gray-600 leading-relaxed whitespace-pre-line">{(job as any).responsibilities}</p>
              </div>
            )}
            {job.requirements && job.requirements.length > 0 && (
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Exigences</h2>
                <ul className="space-y-2">
                  {job.requirements.map((req: string, i: number) => (
                    <li key={i} className="flex items-start gap-2 text-gray-600">
                      <i className="ri-checkbox-circle-line text-teal-500 mt-0.5 flex-shrink-0"></i>
                      {req}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {(job as any).profile && (
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Profil recherché</h2>
                <p className="text-gray-600 leading-relaxed whitespace-pre-line">{(job as any).profile}</p>
              </div>
            )}
            {(job as any).benefits && (
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Avantages</h2>
                <p className="text-gray-600 leading-relaxed whitespace-pre-line">{(job as any).benefits}</p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <button onClick={handleApply}
                className="w-full py-3 bg-teal-600 text-white rounded-xl font-bold text-lg hover:bg-teal-700 transition-colors cursor-pointer mb-4">
                Postuler maintenant
              </button>
              <div className="space-y-3 text-sm">
                {[
                  { icon: 'ri-briefcase-line',   label: 'Type', value: job.type },
                  { icon: 'ri-map-pin-line',      label: 'Lieu', value: job.location },
                  { icon: 'ri-global-line',       label: 'Région', value: job.region },
                  { icon: 'ri-user-line',         label: 'Expérience', value: job.experience },
                  { icon: 'ri-calendar-line',     label: 'Date limite', value: job.deadline },
                ].filter(i => i.value).map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-gray-600">
                    <i className={`${item.icon} text-teal-500`}></i>
                    <span className="font-medium text-gray-700">{item.label}:</span>
                    <span>{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
