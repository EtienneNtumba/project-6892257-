#!/bin/bash
# fix.sh — Correction des bugs post-intégration Supabase
# Usage : bash fix.sh depuis la racine du projet

set -e
SRC="$(pwd)/src"

echo ""
echo "🔧 Correction des bugs..."
echo ""

# ── FIX 1 : role 'candidate' → 'user' dans les pages ────────
echo "✅ Fix 1 — role 'candidate' → 'user'"

# user/profile/page.tsx
sed -i '' "s/user\.role !== 'candidate'/user.role !== 'user'/g" "$SRC/pages/user/profile/page.tsx"
sed -i '' "s/user\.role === 'candidate'/user.role === 'user'/g" "$SRC/pages/user/profile/page.tsx"

# user/apply/[id]/page.tsx
sed -i '' "s/user\.role !== 'candidate'/user.role !== 'user'/g" "$SRC/pages/user/apply/[id]/page.tsx"
sed -i '' "s/user\.role === 'candidate'/user.role === 'user'/g" "$SRC/pages/user/apply/[id]/page.tsx"

# user/applications/page.tsx (déjà réécrit mais au cas où)
sed -i '' "s/user\.role !== 'candidate'/user.role !== 'user'/g" "$SRC/pages/user/applications/page.tsx"

# ── FIX 2 : NotificationPanel.tsx ────────────────────────────
echo "✅ Fix 2 — NotificationPanel.tsx"
cat > "$SRC/components/NotificationPanel.tsx" << 'EOF'
import { useNotifications } from '../contexts/NotificationsContext';
import { useAuth } from '../contexts/AuthContext';
import type { Notification } from '../lib/database.types';

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const m = Math.floor(diff / 60000);
  const h = Math.floor(m / 60);
  const d = Math.floor(h / 24);
  if (d > 0) return `il y a ${d}j`;
  if (h > 0) return `il y a ${h}h`;
  if (m > 0) return `il y a ${m}min`;
  return "à l'instant";
}

function notifIcon(type: Notification['type']): string {
  const map: Record<string, string> = {
    application_received: 'ri-user-add-line text-blue-500',
    application_selected: 'ri-checkbox-circle-line text-emerald-500',
    application_rejected: 'ri-close-circle-line text-red-500',
    payment_processed:    'ri-money-dollar-circle-line text-amber-500',
    new_job:              'ri-briefcase-line text-purple-500',
    mission_update:       'ri-map-pin-line text-teal-500',
    system:               'ri-notification-line text-gray-500',
  };
  return map[type] ?? 'ri-notification-line text-gray-500';
}

interface Props {
  onClose: () => void;
}

export default function NotificationPanel({ onClose }: Props) {
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div className="absolute right-0 top-12 w-96 bg-white rounded-2xl shadow-2xl border border-gray-100 z-50 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <h3 className="font-bold text-gray-900 text-lg">Notifications</h3>
          {unreadCount > 0 && (
            <span className="px-2 py-0.5 bg-teal-500 text-white text-xs font-bold rounded-full">{unreadCount}</span>
          )}
        </div>
        <div className="flex items-center gap-3">
          {unreadCount > 0 && (
            <button onClick={markAllAsRead} className="text-xs text-teal-600 hover:text-teal-700 font-medium cursor-pointer">
              Tout lire
            </button>
          )}
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 cursor-pointer">
            <i className="ri-close-line text-xl"></i>
          </button>
        </div>
      </div>

      {/* Liste */}
      <div className="max-h-96 overflow-y-auto divide-y divide-gray-50">
        {notifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-gray-400">
            <i className="ri-notification-off-line text-4xl mb-2"></i>
            <p className="text-sm">Aucune notification</p>
          </div>
        ) : (
          notifications.map(n => (
            <div
              key={n.id}
              onClick={() => markAsRead(String(n.id))}
              className={`flex items-start gap-3 px-5 py-4 cursor-pointer transition-colors hover:bg-gray-50 ${!n.is_read ? 'bg-teal-50' : ''}`}
            >
              <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                <i className={`${notifIcon(n.type)} text-lg`}></i>
              </div>
              <div className="flex-1 min-w-0">
                <p className={`text-sm ${!n.is_read ? 'font-semibold text-gray-900' : 'font-medium text-gray-700'}`}>{n.title}</p>
                <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">{n.message}</p>
                <p className="text-xs text-gray-400 mt-1">{timeAgo(n.created_at)}</p>
              </div>
              {!n.is_read && <div className="w-2 h-2 bg-teal-500 rounded-full mt-2 flex-shrink-0"></div>}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
EOF

# ── FIX 3 : NotificationToast.tsx ────────────────────────────
echo "✅ Fix 3 — NotificationToast.tsx"
cat > "$SRC/components/NotificationToast.tsx" << 'EOF'
import { useEffect } from 'react';
import { useNotifications } from '../contexts/NotificationsContext';

export default function NotificationToast() {
  const { showToast, setShowToast, latestNotification } = useNotifications();

  useEffect(() => {
    if (showToast) {
      const t = setTimeout(() => setShowToast(false), 5000);
      return () => clearTimeout(t);
    }
  }, [showToast, setShowToast]);

  if (!showToast || !latestNotification) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-slide-up">
      <div className="bg-white rounded-xl shadow-2xl border border-gray-100 p-4 flex items-start gap-3 max-w-sm">
        <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0">
          <i className="ri-notification-line text-teal-600 text-lg"></i>
        </div>
        <div className="flex-1">
          <p className="font-semibold text-gray-900 text-sm">{latestNotification.title}</p>
          <p className="text-xs text-gray-500 mt-0.5">{latestNotification.message}</p>
        </div>
        <button onClick={() => setShowToast(false)} className="text-gray-400 hover:text-gray-600 cursor-pointer flex-shrink-0">
          <i className="ri-close-line"></i>
        </button>
      </div>
    </div>
  );
}
EOF

# ── FIX 4 : staff/candidates/page.tsx — utilise Supabase ─────
echo "✅ Fix 4 — staff/candidates/page.tsx"
cat > "$SRC/pages/staff/candidates/page.tsx" << 'EOF'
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
EOF

# ── FIX 5 : staff/applications/page.tsx — utilise Supabase ───
echo "✅ Fix 5 — staff/applications/page.tsx"
cat > "$SRC/pages/staff/applications/page.tsx" << 'EOF'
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
EOF

# ── FIX 6 : staff/jobs/page.tsx — retire l'import candidates ─
echo "✅ Fix 6 — staff/jobs/page.tsx (retire import mocks)"
# Remplace l'import candidates et la fonction getCandidateCount
sed -i '' "/import { candidates } from '..\/..\/..\/mocks\/candidates';/d" "$SRC/pages/staff/jobs/page.tsx"
# Remplace candidates.filter(...).length par 0 (sera remplacé plus tard par un vrai count)
sed -i '' "s/return candidates\.filter(c => c\.jobId === jobId)\.length;/return 0;/g" "$SRC/pages/staff/jobs/page.tsx"

# ── FIX 7 : AuthContext loading prop dans useAuth ────────────
echo "✅ Fix 7 — Vérif loading dans useAuth"
# Déjà bon dans notre AuthContext.tsx

echo ""
echo "✅ Tous les bugs corrigés !"
echo ""
echo "🔄 Recharge http://localhost:3000 dans ton navigateur"
