import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useJobs, type JobPost } from '../../../store/jobsStore';
import JobForm from './components/JobForm';

export default function StaffJobsPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { jobs, add, update, remove } = useJobs();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [editingJob, setEditingJob] = useState<JobPost | null>(null);
  const [successMsg, setSuccessMsg] = useState('');

  const showSuccess = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const handleDelete = (id: string) => {
    if (window.confirm(t('staff.jobs.confirmDelete'))) {
      remove(id);
      showSuccess('Offre supprimée avec succès');
    }
  };

  const handleToggleStatus = (job: JobPost) => {
    const newStatus = job.status === 'open' ? 'closed' : 'open';
    update(job.id, { status: newStatus });
  };

  const handleFormSubmit = (formData: Omit<JobPost, 'id' | 'publishedDate'>) => {
    if (editingJob) {
      update(editingJob.id, formData);
      showSuccess('Offre mise à jour avec succès');
    } else {
      add(formData);
      showSuccess('Offre publiée avec succès ! Elle est maintenant visible sur la liste publique.');
    }
    setShowForm(false);
    setEditingJob(null);
  };

  const getApplicationsCount = (jobId: string) => {
    return 0;
  };

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || job.status === statusFilter;
    const matchesCategory = categoryFilter === 'all' || job.category === categoryFilter;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      open: 'bg-green-100 text-green-700',
      closed: 'bg-gray-100 text-gray-600',
      urgent: 'bg-red-100 text-red-700',
    };
    return styles[status] || styles.open;
  };

  const getStatusLabel = (status: string) => {
    const labels: Record<string, string> = {
      open: t('staff.jobs.statusOpen'),
      closed: t('staff.jobs.statusClosed'),
      urgent: t('staff.jobs.statusUrgent'),
    };
    return labels[status] || status;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Success Toast */}
      {successMsg && (
        <div className="fixed top-6 right-6 z-50 flex items-center gap-3 bg-teal-600 text-white px-5 py-3 rounded-xl shadow-lg animate-pulse">
          <i className="ri-checkbox-circle-fill text-lg"></i>
          <span className="text-sm font-medium">{successMsg}</span>
        </div>
      )}

      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{t('staff.jobs.title')}</h1>
              <p className="text-gray-500 mt-1 text-sm">{t('staff.jobs.subtitle')}</p>
            </div>
            <button
              onClick={() => { setEditingJob(null); setShowForm(true); }}
              className="flex items-center gap-2 px-5 py-2.5 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors whitespace-nowrap cursor-pointer text-sm font-medium"
            >
              <i className="ri-add-line text-lg"></i>
              {t('staff.jobs.publishNew')}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[
            { label: t('staff.jobs.totalJobs'), value: jobs.length, icon: 'ri-briefcase-line', color: 'teal' },
            { label: t('staff.jobs.openJobs'), value: jobs.filter(j => j.status === 'open').length, icon: 'ri-checkbox-circle-line', color: 'green' },
            { label: t('staff.jobs.urgentJobs'), value: jobs.filter(j => j.status === 'urgent').length, icon: 'ri-alarm-warning-line', color: 'red' },
            { label: t('staff.jobs.closedJobs'), value: jobs.filter(j => j.status === 'closed').length, icon: 'ri-close-circle-line', color: 'gray' },
          ].map((stat, i) => (
            <div key={i} className="bg-white rounded-xl shadow-sm p-5 flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500 mb-1">{stat.label}</p>
                <p className={`text-2xl font-bold text-${stat.color}-600`}>{stat.value}</p>
              </div>
              <div className={`w-11 h-11 bg-${stat.color}-100 rounded-lg flex items-center justify-center`}>
                <i className={`${stat.icon} text-xl text-${stat.color}-600`}></i>
              </div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm p-5 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <i className="ri-search-line absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={t('staff.jobs.searchPlaceholder')}
                className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm"
            >
              <option value="all">{t('staff.jobs.allStatus')}</option>
              <option value="open">{t('staff.jobs.statusOpen')}</option>
              <option value="urgent">{t('staff.jobs.statusUrgent')}</option>
              <option value="closed">{t('staff.jobs.statusClosed')}</option>
            </select>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm"
            >
              <option value="all">{t('staff.jobs.allCategories')}</option>
              <option value="Terrain">{t('staff.jobs.form.categoryField')}</option>
              <option value="Coordination">{t('staff.jobs.form.categoryCoordination')}</option>
              <option value="Logistique">{t('staff.jobs.form.categoryLogistics')}</option>
              <option value="Santé publique">{t('staff.jobs.form.categoryPublicHealth')}</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  {[
                    t('staff.jobs.tableTitle'),
                    t('staff.jobs.tableCategory'),
                    'Lieu / Région',
                    'Salaire',
                    'Niveau',
                    'Candidatures',
                    t('staff.jobs.tableStatus'),
                    t('staff.jobs.tablePublished'),
                    t('staff.jobs.tableActions'),
                  ].map((h, i) => (
                    <th key={i} className="px-5 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredJobs.map((job) => {
                  const applicationsCount = getApplicationsCount(job.id);
                  return (
                    <tr key={job.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 bg-teal-100 rounded-lg flex items-center justify-center flex-shrink-0">
                            <i className="ri-briefcase-line text-teal-600 text-sm"></i>
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900 text-sm">{job.title}</p>
                            <p className="text-xs text-gray-400">{job.type}{job.duration ? ` · ${job.duration}` : ''}</p>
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
                          {job.salaryMin && job.salaryMax ? `${job.salaryMin}€ - ${job.salaryMax}€` : '—'}
                        </p>
                        <p className="text-xs text-gray-400">/mois</p>
                      </td>
                      <td className="px-5 py-4">
                        <span className="text-sm text-gray-600">{job.level || '—'}</span>
                      </td>
                      <td className="px-5 py-4">
                        <button
                          onClick={() => navigate('/staff/applications')}
                          className="flex items-center gap-1.5 px-2.5 py-1 bg-teal-50 text-teal-700 rounded-lg hover:bg-teal-100 transition-colors cursor-pointer text-sm font-medium whitespace-nowrap"
                        >
                          <i className="ri-file-list-3-line text-sm"></i>
                          {applicationsCount}
                        </button>
                      </td>
                      <td className="px-5 py-4">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${getStatusBadge(job.status)}`}>
                          {getStatusLabel(job.status)}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <span className="text-xs text-gray-500">{job.publishedDate}</span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => handleToggleStatus(job)}
                            className="p-1.5 text-gray-500 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
                            title={job.status === 'open' ? t('staff.jobs.close') : t('staff.jobs.open')}
                          >
                            <i className={`ri-${job.status === 'open' ? 'pause' : 'play'}-circle-line text-base`}></i>
                          </button>
                          <button
                            onClick={() => { setEditingJob(job); setShowForm(true); }}
                            className="p-1.5 text-teal-600 hover:bg-teal-50 rounded-lg transition-colors cursor-pointer"
                            title={t('staff.jobs.edit')}
                          >
                            <i className="ri-edit-line text-base"></i>
                          </button>
                          <button
                            onClick={() => handleDelete(job.id)}
                            className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                            title={t('staff.jobs.delete')}
                          >
                            <i className="ri-delete-bin-line text-base"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {filteredJobs.length === 0 && (
            <div className="text-center py-16">
              <i className="ri-inbox-line text-5xl text-gray-200 mb-3"></i>
              <p className="text-gray-400 text-sm">{t('staff.jobs.noResults')}</p>
            </div>
          )}
        </div>
      </div>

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