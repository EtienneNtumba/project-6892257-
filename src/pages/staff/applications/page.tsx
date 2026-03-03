import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllApplications, updateApplicationStatus } from '../../../services/applications';
import { getAllJobs } from '../../../services/jobs';
import type { ApplicationWithJob } from '../../../services/applications';
import type { Job } from '../../../lib/database.types';

function getStatusBadge(status: string) {
  const map: Record<string, string> = { pending:'bg-amber-100 text-amber-700', reviewing:'bg-blue-100 text-blue-700', selected:'bg-emerald-100 text-emerald-700', hired:'bg-green-100 text-green-700', rejected:'bg-red-100 text-red-700' };
  return map[status] ?? 'bg-gray-100 text-gray-700';
}
function getStatusLabel(status: string) {
  const map: Record<string,string> = { pending:'En attente', reviewing:'En révision', selected:'Sélectionné', hired:'Embauché', rejected:'Rejeté' };
  return map[status] ?? status;
}

export default function StaffApplications() {
  const navigate = useNavigate();
  const [applications, setApplications] = useState<ApplicationWithJob[]>([]);
  const [jobs, setJobs]                 = useState<Job[]>([]);
  const [selectedJobId, setSelectedJobId] = useState<string>('all');
  const [loading, setLoading]           = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const [apps, jobList] = await Promise.all([getAllApplications(), getAllJobs()]);
      setApplications(apps); setJobs(jobList);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const filtered = selectedJobId === 'all'
    ? applications
    : applications.filter(a => String(a.job_id) === selectedJobId);

  const counts = {
    total:    applications.length,
    pending:  applications.filter(a=>a.status==='pending'||a.status==='reviewing').length,
    selected: applications.filter(a=>a.status==='selected'||a.status==='hired').length,
    rejected: applications.filter(a=>a.status==='rejected').length,
  };

  const handleStatusChange = async (id: number, status: 'selected'|'rejected') => {
    await updateApplicationStatus(id, status);
    await load();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-emerald-700 to-amber-600 text-white px-8 py-12">
        <h1 className="text-4xl font-bold mb-2">Candidatures par Offre</h1>
        <p className="text-emerald-50 text-lg">Gérez les candidatures reçues pour chaque poste</p>
      </div>
      <div className="px-8 py-8">
        {/* KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[['Total', counts.total,'text-gray-900','bg-gray-100'],['En attente',counts.pending,'text-amber-700','bg-amber-50'],['Sélectionnés',counts.selected,'text-emerald-700','bg-emerald-50'],['Rejetés',counts.rejected,'text-red-700','bg-red-50']].map(([l,v,tc,bg],i)=>(
            <div key={i} className={`${bg} rounded-xl p-5`}><p className="text-sm text-gray-600 mb-1">{l}</p><p className={`text-3xl font-bold ${tc}`}>{loading?'—':v}</p></div>
          ))}
        </div>
        {/* Filtre par offre */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-6 flex flex-wrap gap-3 items-center">
          <span className="text-sm font-semibold text-gray-700">Filtrer par offre :</span>
          <select value={selectedJobId} onChange={e=>setSelectedJobId(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg text-sm cursor-pointer flex-1 max-w-sm">
            <option value="all">Toutes les offres ({applications.length})</option>
            {jobs.map(j=>(
              <option key={j.id} value={String(j.id)}>
                {j.title} ({applications.filter(a=>a.job_id===j.id).length})
              </option>
            ))}
          </select>
          <button onClick={load} className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-lg text-sm font-medium hover:bg-emerald-100 cursor-pointer">
            <i className="ri-refresh-line mr-1"></i>Actualiser
          </button>
        </div>
        {/* Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          {loading ? (
            <div className="p-8 space-y-3">{[...Array(5)].map((_,i)=><div key={i} className="h-14 bg-gray-100 rounded-lg animate-pulse"></div>)}</div>
          ) : filtered.length === 0 ? (
            <div className="p-16 text-center text-gray-400"><i className="ri-inbox-line text-5xl mb-3"></i><p>Aucune candidature</p></div>
          ) : (
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>{['Candidat','Offre','Région','Expérience','Date','Statut','Actions'].map(h=>(
                  <th key={h} className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">{h}</th>
                ))}</tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.map(a=>(
                  <tr key={a.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-teal-100 rounded-full flex items-center justify-center text-teal-700 font-bold text-sm">
                          {a.first_name[0]}{a.last_name[0]}
                        </div>
                        <div><p className="font-semibold text-gray-900 text-sm">{a.first_name} {a.last_name}</p><p className="text-xs text-gray-400">{a.email}</p></div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">{a.job?.title ?? `#${a.job_id}`}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{a.region ?? '—'}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{a.experience ?? '—'}</td>
                    <td className="px-6 py-4 text-xs text-gray-500">{a.applied_at?.split('T')[0]}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${getStatusBadge(a.status)}`}>
                        {getStatusLabel(a.status)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button onClick={()=>navigate('/staff/candidates')} className="text-xs px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 cursor-pointer">
                          Détail
                        </button>
                        {(a.status==='pending'||a.status==='reviewing') && (<>
                          <button onClick={()=>handleStatusChange(a.id,'selected')} className="text-xs px-3 py-1.5 bg-emerald-100 text-emerald-700 rounded-lg hover:bg-emerald-200 cursor-pointer">✓</button>
                          <button onClick={()=>handleStatusChange(a.id,'rejected')} className="text-xs px-3 py-1.5 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 cursor-pointer">✗</button>
                        </>)}
                      </div>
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
