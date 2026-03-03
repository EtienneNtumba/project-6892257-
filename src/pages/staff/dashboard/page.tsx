import { useEffect, useState } from 'react';
import { supabase } from '../../../lib/supabase';

interface Stats { total: number; selected: number; pending: number; rejected: number; openPositions: number; selectionRate: number; }
interface Activity { candidate: string; action: string; position: string; time: string; type: 'new'|'selected'|'pending'|'rejected'; }

export default function StaffDashboard() {
  const [stats, setStats]           = useState<Stats>({ total:0,selected:0,pending:0,rejected:0,openPositions:0,selectionRate:0 });
  const [activity, setActivity]     = useState<Activity[]>([]);
  const [loading, setLoading]       = useState(true);

  useEffect(() => {
    (async () => {
      const { data: apps } = await supabase.from('applications').select('id,status,first_name,last_name,position,applied_at');
      const { data: jobs } = await supabase.from('jobs').select('id').eq('is_active', true);
      if (apps) {
        const total = apps.length, selected = apps.filter(a=>a.status==='selected'||a.status==='hired').length, pending = apps.filter(a=>a.status==='pending'||a.status==='reviewing').length, rejected = apps.filter(a=>a.status==='rejected').length;
        setStats({ total, selected, pending, rejected, openPositions: jobs?.length??0, selectionRate: total>0?Math.round(selected/total*100):0 });
        setActivity([...apps].sort((a,b)=>new Date(b.applied_at).getTime()-new Date(a.applied_at).getTime()).slice(0,5).map(a=>{
          const h=Math.floor((Date.now()-new Date(a.applied_at).getTime())/3600000), d=Math.floor(h/24);
          const typeMap:Record<string,Activity['type']>={pending:'new',reviewing:'pending',selected:'selected',hired:'selected',rejected:'rejected'};
          const actionMap:Record<string,string>={pending:'Nouvelle candidature',reviewing:'En cours de révision',selected:'Candidat sélectionné',hired:'Candidat embauché',rejected:'Candidature rejetée'};
          return { candidate:`${a.first_name} ${a.last_name}`, action:actionMap[a.status]??'Mise à jour', position:a.position??'—', time:d>0?`${d} jour${d>1?'s':''}`:`${h}h`, type:typeMap[a.status]??'pending' };
        }));
      }
      setLoading(false);
    })();
  }, []);

  const kpis = [
    {label:'Total Candidats',value:stats.total,icon:'ri-user-line',tc:'text-blue-600',bg:'bg-blue-50'},
    {label:'Sélectionnés',value:stats.selected,icon:'ri-user-star-line',tc:'text-emerald-600',bg:'bg-emerald-50'},
    {label:'En Attente',value:stats.pending,icon:'ri-time-line',tc:'text-amber-600',bg:'bg-amber-50'},
    {label:'Rejetés',value:stats.rejected,icon:'ri-user-unfollow-line',tc:'text-red-600',bg:'bg-red-50'},
    {label:'Postes Ouverts',value:stats.openPositions,icon:'ri-briefcase-line',tc:'text-purple-600',bg:'bg-purple-50'},
    {label:'Taux de Sélection',value:`${stats.selectionRate}%`,icon:'ri-percent-line',tc:'text-teal-600',bg:'bg-teal-50'},
  ];
  const iconMap={new:'ri-user-add-line text-blue-600',selected:'ri-checkbox-circle-line text-emerald-600',pending:'ri-time-line text-amber-600',rejected:'ri-close-circle-line text-red-600'};

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-emerald-700 to-amber-600 text-white px-8 py-12"><h1 className="text-4xl font-bold mb-2">Tableau de Bord Staff</h1><p className="text-emerald-50 text-lg">Vue d'ensemble de la gestion des candidats</p></div>
      <div className="px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {kpis.map((k,i)=>(
            <div key={i} className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6">
              <div className="flex items-start justify-between mb-4"><div className={`w-14 h-14 ${k.bg} rounded-xl flex items-center justify-center`}><i className={`${k.icon} text-2xl ${k.tc}`}></i></div>{loading&&<div className="w-4 h-4 border-2 border-gray-200 border-t-teal-500 rounded-full animate-spin"></div>}</div>
              <h3 className="text-gray-600 text-sm font-medium mb-1">{k.label}</h3><p className={`text-4xl font-bold ${k.tc}`}>{loading?'—':k.value}</p>
            </div>
          ))}
        </div>
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between mb-6"><h2 className="text-2xl font-bold text-gray-800">Activité Récente</h2><a href="/staff/candidates" className="text-emerald-700 font-medium text-sm flex items-center gap-2 cursor-pointer">Voir tout <i className="ri-arrow-right-line"></i></a></div>
          {loading?[...Array(4)].map((_,i)=><div key={i} className="h-16 bg-gray-100 rounded-lg animate-pulse mb-3"></div>):activity.length===0?<p className="text-gray-500 text-center py-8">Aucune activité récente</p>:(
            <div className="space-y-4">{activity.map((a,i)=>(
              <div key={i} className="flex items-center gap-4 p-4 hover:bg-gray-50 rounded-lg transition-colors">
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0"><i className={`${iconMap[a.type]} text-xl`}></i></div>
                <div className="flex-1"><p className="font-semibold text-gray-800">{a.candidate}</p><p className="text-sm text-gray-600">{a.action} - {a.position}</p></div>
                <span className="text-sm text-gray-500 whitespace-nowrap">{a.time}</span>
              </div>
            ))}</div>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <a href="/staff/candidates" className="bg-gradient-to-br from-emerald-600 to-emerald-700 text-white rounded-xl p-6 hover:shadow-xl transition-all cursor-pointer"><i className="ri-user-search-line text-4xl mb-3"></i><h3 className="text-xl font-bold mb-2">Gérer les Candidats</h3><p className="text-emerald-100 text-sm">Consulter et traiter les candidatures</p></a>
          <a href="/staff/payments" className="bg-gradient-to-br from-amber-600 to-amber-700 text-white rounded-xl p-6 hover:shadow-xl transition-all cursor-pointer"><i className="ri-money-dollar-circle-line text-4xl mb-3"></i><h3 className="text-xl font-bold mb-2">Paiements</h3><p className="text-amber-100 text-sm">Gérer les paiements des agents</p></a>
          <a href="/reports" className="bg-gradient-to-br from-teal-600 to-teal-700 text-white rounded-xl p-6 hover:shadow-xl transition-all cursor-pointer"><i className="ri-file-chart-line text-4xl mb-3"></i><h3 className="text-xl font-bold mb-2">Rapports</h3><p className="text-teal-100 text-sm">Consulter les rapports et analyses</p></a>
        </div>
      </div>
    </div>
  );
}
