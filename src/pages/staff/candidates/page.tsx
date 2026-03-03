import { useState, useEffect } from 'react';
import { getAllApplications, updateApplicationStatus } from '../../../services/applications';
import type { ApplicationWithJob } from '../../../services/applications';
import type { ApplicationStatus } from '../../../lib/database.types';
import CandidatesTable from './components/CandidatesTable';
import CandidateDetail from './components/CandidateDetail';

export default function StaffCandidates() {
  const [applications, setApplications] = useState<ApplicationWithJob[]>([]);
  const [loading, setLoading]           = useState(true);
  const [selected, setSelected]         = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState('all');
  const [positionFilter, setPositionFilter] = useState('all');
  const [regionFilter, setRegionFilter] = useState('all');
  const [searchQuery, setSearchQuery]   = useState('');

  const load = async () => {
    setLoading(true);
    try { setApplications(await getAllApplications()); }
    catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const candidates = applications.map(a => ({
    id: String(a.id),
    jobId: String(a.job_id),
    firstName: a.first_name, lastName: a.last_name, email: a.email,
    phone: a.phone ?? '', country: a.country ?? '', region: a.region ?? '',
    position: a.position ?? a.job?.title ?? '', appliedDate: a.applied_at?.split('T')[0] ?? '',
    status: a.status, experience: a.experience ?? '', education: a.education ?? '',
    languages: [] as string[], availability: a.availability ?? '',
    salary: a.expected_salary ?? '', motivation: a.motivation ?? '',
    cv: a.cv_url ?? '', specialty: a.specialty ?? '',
    cvFileName: a.cv_file_name ?? '', photoFileName: a.photo_file_name ?? '',
  }));

  const positions = Array.from(new Set(candidates.map(c => c.position).filter(Boolean)));
  const regions   = Array.from(new Set(candidates.map(c => c.region).filter(Boolean)));

  const filtered = candidates.filter(c => {
    const ms = statusFilter === 'all' || c.status === statusFilter;
    const mp = positionFilter === 'all' || c.position === positionFilter;
    const mr = regionFilter === 'all' || c.region === regionFilter;
    const mq = !searchQuery ||
      c.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.email.toLowerCase().includes(searchQuery.toLowerCase());
    return ms && mp && mr && mq;
  });

  const counts = {
    all: candidates.length,
    pending:  candidates.filter(c => c.status==='pending'||c.status==='reviewing').length,
    selected: candidates.filter(c => c.status==='selected'||c.status==='hired').length,
    rejected: candidates.filter(c => c.status==='rejected').length,
  };

  if (selected) {
    const cand = candidates.find(c => c.id === selected);
    if (cand) return (
      <CandidateDetail
        candidate={cand}
        onBack={() => setSelected(null)}
        onStatusChange={async (status: string) => {
          await updateApplicationStatus(Number(selected), status as ApplicationStatus);
          await load(); setSelected(null);
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-emerald-700 to-amber-600 text-white px-8 py-12">
        <h1 className="text-4xl font-bold mb-2">Gestion des Candidats</h1>
        <p className="text-emerald-50 text-lg">Consulter et traiter les candidatures reçues</p>
      </div>
      <div className="px-8 py-8">
        {/* Tabs statut */}
        <div className="flex flex-wrap gap-3 mb-6">
          {([['all','Tous','bg-gray-700'],['pending','En attente','bg-amber-600'],['selected','Sélectionnés','bg-emerald-600'],['rejected','Rejetés','bg-red-600']] as const).map(([key,label,color])=>(
            <button key={key} onClick={()=>setStatusFilter(key)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer ${statusFilter===key?`${color} text-white shadow`:'bg-white text-gray-700 hover:bg-gray-100'}`}>
              {label} ({counts[key as keyof typeof counts]})
            </button>
          ))}
        </div>
        {/* Filtres */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-6 flex flex-wrap gap-4">
          <input type="text" placeholder="Rechercher..." value={searchQuery} onChange={e=>setSearchQuery(e.target.value)}
            className="flex-1 min-w-48 px-4 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500" />
          <select value={positionFilter} onChange={e=>setPositionFilter(e.target.value)} className="px-4 py-2 border border-gray-200 rounded-lg text-sm cursor-pointer">
            <option value="all">Tous les postes</option>
            {positions.map(p=><option key={p} value={p}>{p}</option>)}
          </select>
          <select value={regionFilter} onChange={e=>setRegionFilter(e.target.value)} className="px-4 py-2 border border-gray-200 rounded-lg text-sm cursor-pointer">
            <option value="all">Toutes les régions</option>
            {regions.map(r=><option key={r} value={r}>{r}</option>)}
          </select>
          <button onClick={load} className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-lg text-sm font-medium hover:bg-emerald-100 cursor-pointer">
            <i className="ri-refresh-line mr-1"></i>Actualiser
          </button>
        </div>
        {loading
          ? [...Array(5)].map((_,i)=><div key={i} className="h-16 bg-white rounded-xl animate-pulse mb-3 border border-gray-100"></div>)
          : <CandidatesTable candidates={filtered} onSelectCandidate={setSelected} />
        }
      </div>
    </div>
  );
}
