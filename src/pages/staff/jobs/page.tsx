import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useJobs, type JobPost } from '../../../store/jobsStore';
import { supabase } from '../../../lib/supabase';
import JobForm from './components/JobForm';

export default function StaffJobsPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { jobs, add, update, remove, loading } = useJobs();
  const [searchTerm, setSearchTerm]     = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [showForm, setShowForm]         = useState(false);
  const [editingJob, setEditingJob]     = useState<JobPost | null>(null);
  const [successMsg, setSuccessMsg]     = useState('');
  const [appCounts, setAppCounts]       = useState<Record<number, number>>({});

  // Charge le nombre de candidatures par offre depuis Supabase
  useEffect(() => {
    supabase
      .from('applications')
      .select('job_id')
      .then(({ data }) => {
        if (!data) return;
        const counts: Record<number, number> = {};
        data.forEach(a => { counts[a.job_id] = (counts[a.job_id] ?? 0) + 1; });
        setAppCounts(counts);
      });
  }, []);

  const showSuccess = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(''), 3500);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette offre ?')) {
      await remove(id);
      showSuccess('Offre supprimée avec succès');
    }
  };

  const handleToggleStatus = async (job: JobPost) => {
    const newStatus = job.status === 'open' ? 'closed' : 'open';
    await update(job.id, { status: newStatus });
  };

  const handleFormSubmit = async (formData: Omit<JobPost, 'id' | 'publishedDate'>) => {
    if (editingJob) {
      await update(editingJob.id, formData);
      showSuccess('✅ Offre mise à jour — visible sur la page des offres !');
    } else {
      await add(formData);
      showSuccess('✅ Offre publiée — visible immédiatement sur la page des offres !');
    }
    setShowForm(false);
    setEditingJob(null);
  };

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus   = statusFilter === 'all' || job.status === statusFilter;
    const matchesCategory = categoryFilter === 'all' || job.category === categoryFilter;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      open:   'bg-green-100 text-green-700',
      closed: 'bg-gray-100 text-gray-600',
      urgent: 'bg-red-100 text-red-700',
    };
    return styles[status] ?? styles.open;
  };

  const getStatusLabel = (status: string) => {
    const labels: Record<string, string> = {
      open:   'Ouvert',
      closed: 'Fermé',
      urgent: 'Urgent',
    };
    return labels[status] ?? status;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Toast succès */}
      {successMsg && (
        <div className="fixed top-6 right-6 z-50 flex items-center gap-3 bg-teal-600 text-white px-5 py-3 rounded-xl shadow-lg">
          <i className="ri-checkbox-circle-fill text-lg"></i>
          <span className="text-sm font-medium">{successMsg}</span>
        </div>
      )}

      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Gestion des Offres</h1>
              <p className="text-gray-500 mt-1 text-sm">
                Créez et gérez les offres d'emploi publiées sur la plateforme
              </p>
            </div>
            <button
              onClick={() => { setEditingJob(null); setShowForm(true); }}
              className="flex items-center gap-2 px-5 py-2.5 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors text-sm font-semibold cursor-pointer"
            >
              <i className="ri-add-line text-lg"></i>
              Publier une offre
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Total offres',  value: jobs.length,                                icon: 'ri-briefcase-line',       color: 'teal'  },
            { label: 'Ouvertes',      value: jobs.filter(j=>j.status==='open').length,   icon: 'ri-checkbox-circle-line', color: 'green' },
            { label: 'Urgentes',      value: jobs.filter(j=>j.status==='urgent').length, icon: 'ri-alarm-warning-line',   color: 'red'   },
            { label: 'Fermées',       value: jobs.filter(j=>j.status==='closed').length, icon: 'ri-close-circle-line',    color: 'gray'  },
          ].map((stat, i) => (
            <div key={i} className="bg-white rounded-xl shadow-sm p-5 flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500 mb-1">{stat.label}</p>
                <p className={`text-2xl font-bold text-${stat.color}-600`}>
                  {loading ? '—' : stat.value}
                </p>
              </div>
              <div className={`w-11 h-11 bg-${stat.color}-100 rounded-lg flex items-center justify-center`}>
                <i className={`${stat.icon} text-xl text-${stat.color}-600`}></i>
              </div>
            </div>
          ))}
        </div>

        {/* Filtres */}
        <div className="bg-white rounded-xl shadow-sm p-5 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <i className="ri-search-line absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
              <input
                type="text" value={searchTerm} onChange={e => setSearchTerm(e.target.value)}
                placeholder="Rechercher une offre..."
                className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 text-sm"
              />
            </div>
            <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm cursor-pointer">
              <option value="all">Tous les statuts</option>
              <option value="open">Ouvert</option>
              <option value="urgent">Urgent</option>
              <option value="closed">Fermé</option>
            </select>
            <select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm cursor-pointer">
              <option value="all">Toutes les catégories</option>
              <option value="Terrain">Terrain</option>
              <option value="Coordination">Coordination</option>
              <option value="Logistique">Logistique</option>
              <option value="Santé publique">Santé publique</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          {loading ? (
            <div className="p-8 space-y-3">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-16 bg-gray-100 rounded-lg animate-pulse"></div>
              ))}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    {['Titre du poste','Catégorie','Lieu / Région','Salaire','Niveau','Candidatures','Statut','Publié le','Actions'].map((h, i) => (
                      <th key={i} className="px-5 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filteredJobs.map(job => (
                    <tr key={job.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 bg-teal-100 rounded-lg flex items-center justify-center flex-shrink-0">
                            <i className="ri-briefcase-line text-teal-600 text-sm"></i>
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900 text-sm">{job.title}</p>
                            <p className="text-xs text-gray-400">{job.type}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-teal-50 text-teal-700">
                          {job.category}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <p className="text-sm text-gray-700">{job.location}</p>
                        <p className="text-xs text-gray-400">{job.region}</p>
                      </td>
                      <td className="px-5 py-4">
                        <p className="text-sm font-medium text-gray-900">
                          {job.salary_range ?? (job.salaryMin && job.salaryMax ? `${job.salaryMin}–${job.salaryMax} USD` : '—')}
                        </p>
                      </td>
                      <td className="px-5 py-4 text-sm text-gray-600">{(job as any).level ?? '—'}</td>
                      <td className="px-5 py-4">
                        <button
                          onClick={() => navigate('/staff/applications')}
                          className="flex items-center gap-1.5 px-2.5 py-1 bg-teal-50 text-teal-700 rounded-lg hover:bg-teal-100 text-sm font-medium cursor-pointer"
                        >
                          <i className="ri-file-list-3-line text-sm"></i>
                          {appCounts[Number(job.id)] ?? 0}
                        </button>
                      </td>
                      <td className="px-5 py-4">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${getStatusBadge(job.status)}`}>
                          {getStatusLabel(job.status)}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-xs text-gray-500">{job.publishedDate ?? '—'}</td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => handleToggleStatus(job)}
                            className="p-1.5 text-gray-500 hover:bg-gray-100 rounded-lg cursor-pointer"
                            title={job.status === 'open' ? 'Fermer' : 'Ouvrir'}
                          >
                            <i className={`ri-${job.status === 'open' ? 'pause' : 'play'}-circle-line text-base`}></i>
                          </button>
                          <button
                            onClick={() => { setEditingJob(job); setShowForm(true); }}
                            className="p-1.5 text-teal-600 hover:bg-teal-50 rounded-lg cursor-pointer"
                            title="Modifier"
                          >
                            <i className="ri-edit-line text-base"></i>
                          </button>
                          <button
                            onClick={() => handleDelete(job.id)}
                            className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg cursor-pointer"
                            title="Supprimer"
                          >
                            <i className="ri-delete-bin-line text-base"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {filteredJobs.length === 0 && (
                <div className="text-center py-16">
                  <i className="ri-inbox-line text-5xl text-gray-200 mb-3"></i>
                  <p className="text-gray-400 text-sm mb-4">Aucune offre trouvée</p>
                  <button
                    onClick={() => { setEditingJob(null); setShowForm(true); }}
                    className="px-5 py-2 bg-teal-600 text-white rounded-lg text-sm font-medium cursor-pointer hover:bg-teal-700"
                  >
                    Publier la première offre
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Modal formulaire */}
      {showForm && (
        <JobForm
          initialData={editingJob || undefined}
          onSubmit={handleFormSubmit}
          onCancel={() => { setShowForm(false); setEditingJob(null); }}
          isEdit={!!editingJob}
        />
      )}
    </div>
  );
}
