import { useState, useEffect } from 'react';
import { getAllApplicationsStaff } from '../../../services/dataService';
import { updateApplicationStatus } from '../../../services/applications';

export default function StaffApplicationsPage() {
  const [applications, setApplications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [jobFilter, setJobFilter] = useState('all');
  const [updating, setUpdating] = useState<number | null>(null);

  const load = async () => {
    setLoading(true);
    try {
      const data = await getAllApplicationsStaff();
      setApplications(data);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const handleStatus = async (id: number, status: 'pending' | 'selected' | 'rejected', notes?: string) => {
    setUpdating(id);
    try {
      await updateApplicationStatus(id, status, notes);
      setApplications(prev => prev.map(a => a.id === id ? { ...a, status } : a));
    } catch (e) { console.error(e); }
    finally { setUpdating(null); }
  };

  const jobs = [...new Set(applications.map(a => a.job?.title).filter(Boolean))];

  const filtered = applications.filter(a => {
    if (filter !== 'all' && a.status !== filter) return false;
    if (jobFilter !== 'all' && a.job?.title !== jobFilter) return false;
    return true;
  });

  const stats = {
    total:    applications.length,
    pending:  applications.filter(a => a.status === 'pending').length,
    selected: applications.filter(a => a.status === 'selected').length,
    rejected: applications.filter(a => a.status === 'rejected').length,
  };

  const statusBadge = (status: string) => {
    const map: Record<string, string> = {
      pending:  'bg-yellow-100 text-yellow-700',
      selected: 'bg-green-100 text-green-700',
      rejected: 'bg-red-100 text-red-700',
    };
    const labels: Record<string, string> = { pending: 'En attente', selected: 'Sélectionné', rejected: 'Rejeté' };
    return <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${map[status] || 'bg-gray-100 text-gray-700'}`}>{labels[status] || status}</span>;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-teal-600 to-amber-500 text-white py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold mb-1">Candidatures par Offre</h1>
          <p className="text-teal-100">Gérez les candidatures reçues pour chaque poste</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total',       value: stats.total,    color: 'gray' },
            { label: 'En attente',  value: stats.pending,  color: 'yellow' },
            { label: 'Sélectionnés',value: stats.selected, color: 'green' },
            { label: 'Rejetés',     value: stats.rejected, color: 'red' },
          ].map((s, i) => (
            <div key={i} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
              <p className="text-xs text-gray-500 mb-1">{s.label}</p>
              <p className={`text-3xl font-bold text-${s.color}-600`}>{s.value}</p>
            </div>
          ))}
        </div>

        {/* Filtres */}
        <div className="bg-white rounded-xl shadow-sm p-5 mb-6 flex flex-wrap gap-3 items-center">
          <select value={jobFilter} onChange={e => setJobFilter(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg text-sm cursor-pointer focus:ring-2 focus:ring-teal-500">
            <option value="all">Toutes les offres ({applications.length})</option>
            {jobs.map(j => <option key={j} value={j}>{j}</option>)}
          </select>
          <div className="flex gap-2">
            {['all', 'pending', 'selected', 'rejected'].map(s => (
              <button key={s} onClick={() => setFilter(s)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                  filter === s ? 'bg-teal-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}>
                {s === 'all' ? 'Tous' : s === 'pending' ? 'En attente' : s === 'selected' ? 'Sélectionnés' : 'Rejetés'}
              </button>
            ))}
          </div>
          <button onClick={load} className="ml-auto flex items-center gap-1.5 px-3 py-1.5 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50 cursor-pointer">
            <i className="ri-refresh-line"></i> Actualiser
          </button>
        </div>

        {/* Tableau */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          {loading ? (
            <div className="flex justify-center py-16">
              <div className="w-10 h-10 border-4 border-teal-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : filtered.length === 0 ? (
            <div className="py-16 text-center">
              <i className="ri-inbox-2-line text-5xl text-gray-300 mb-3"></i>
              <p className="text-gray-500">Aucune candidature</p>
            </div>
          ) : (
            <table className="w-full">
              <thead className="border-b border-gray-100 bg-gray-50">
                <tr>
                  {['Candidat', 'Poste', 'Région', 'Expérience', 'Date', 'Statut', 'Actions'].map(h => (
                    <th key={h} className="py-3 px-4 text-left text-xs font-semibold text-gray-500 uppercase">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map(app => (
                  <tr key={app.id} className="border-b border-gray-50 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center text-teal-700 text-xs font-bold flex-shrink-0">
                          {(app.first_name?.[0] || '?').toUpperCase()}{(app.last_name?.[0] || '').toUpperCase()}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-gray-900">
                            {app.first_name && app.last_name ? `${app.first_name} ${app.last_name}` : app.email || `Candidat #${app.id}`}
                          </p>
                          <p className="text-xs text-gray-400">{app.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-700">{app.job?.title || `#${app.job_id}`}</td>
                    <td className="py-3 px-4 text-sm text-gray-600">{app.job?.region || '—'}</td>
                    <td className="py-3 px-4 text-sm text-gray-600">{app.experience_years || '—'}</td>
                    <td className="py-3 px-4 text-xs text-gray-500">
                      {new Date(app.applied_at).toLocaleDateString('fr-FR')}
                    </td>
                    <td className="py-3 px-4">{statusBadge(app.status)}</td>
                    <td className="py-3 px-4">
                      {updating === app.id ? (
                        <div className="w-5 h-5 border-2 border-teal-500 border-t-transparent rounded-full animate-spin"></div>
                      ) : (
                        <div className="flex gap-1">
                          {app.status !== 'selected' && (
                            <button onClick={() => handleStatus(app.id, 'selected')}
                              className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium cursor-pointer hover:bg-green-200">
                              ✓ Sélectionner
                            </button>
                          )}
                          {app.status !== 'rejected' && (
                            <button onClick={() => handleStatus(app.id, 'rejected')}
                              className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-medium cursor-pointer hover:bg-red-200">
                              ✗ Rejeter
                            </button>
                          )}
                          {app.status !== 'pending' && (
                            <button onClick={() => handleStatus(app.id, 'pending')}
                              className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs cursor-pointer hover:bg-gray-200">
                              ↺
                            </button>
                          )}
                          {app.cv_url && (
                            <a href={app.cv_url} target="_blank" rel="noreferrer"
                              className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs cursor-pointer hover:bg-blue-200">
                              CV
                            </a>
                          )}
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
