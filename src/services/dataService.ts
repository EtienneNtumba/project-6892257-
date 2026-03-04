import { supabase } from '../lib/supabase';

// ─── Applications ───────────────────────────────────────────
export async function getMyApplications(userId: string) {
  const { data, error } = await supabase
    .from('applications')
    .select('*, job:jobs(id, title, location, category, region, type)')
    .eq('user_id', userId)
    .order('applied_at', { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function getAllApplicationsStaff() {
  const { data, error } = await supabase
    .from('applications')
    .select('*, job:jobs(id, title, location, category, region)')
    .order('applied_at', { ascending: false });
  if (error) throw error;
  return data ?? [];
}

// ─── KPI Stats ──────────────────────────────────────────────
export async function getKpiStats() {
  const { data } = await supabase
    .from('kpi_stats')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(1)
    .single();
  return data ?? {
    missions_completed: 847,
    children_vaccinated: 1245680,
    coverage_rate: 94.7,
    field_hours: 12450,
    active_agents: 243,
  };
}

// ─── Regional Stats ─────────────────────────────────────────
export async function getRegionalStats() {
  const { data } = await supabase
    .from('regional_stats')
    .select('*')
    .order('percentage', { ascending: false });
  if (!data || data.length === 0) {
    return [
      { region_id: 'west-africa',     name: "Afrique de l'Ouest",  agents: 145, missions: 234, children_vaccinated: 456000, coverage_rate: 92.3, status: 'good',      percentage: 30.9 },
      { region_id: 'central-africa',  name: 'Afrique Centrale',     agents: 98,  missions: 187, children_vaccinated: 312000, coverage_rate: 87.5, status: 'warning',   percentage: 24.0 },
      { region_id: 'east-africa',     name: "Afrique de l'Est",     agents: 112, missions: 198, children_vaccinated: 298000, coverage_rate: 91.2, status: 'good',      percentage: 22.0 },
      { region_id: 'southern-africa', name: 'Afrique Australe',     agents: 67,  missions: 134, children_vaccinated: 198000, coverage_rate: 95.8, status: 'excellent', percentage: 15.0 },
      { region_id: 'north-africa',    name: "Afrique du Nord",      agents: 45,  missions: 89,  children_vaccinated: 112000, coverage_rate: 88.4, status: 'good',      percentage: 8.1  },
    ];
  }
  return data;
}

// ─── Monthly Stats ──────────────────────────────────────────
export async function getMonthlyStats() {
  const { data } = await supabase
    .from('monthly_stats')
    .select('*')
    .order('id', { ascending: true });
  if (!data || data.length === 0) {
    return [
      { month: 'Jan', vaccinations: 98500,  target: 95000,  coverage: 87.2 },
      { month: 'Fév', vaccinations: 102300, target: 100000, coverage: 88.5 },
      { month: 'Mar', vaccinations: 115600, target: 110000, coverage: 89.8 },
      { month: 'Avr', vaccinations: 108900, target: 105000, coverage: 90.3 },
      { month: 'Mai', vaccinations: 121400, target: 115000, coverage: 91.2 },
      { month: 'Jun', vaccinations: 118700, target: 115000, coverage: 91.8 },
      { month: 'Jul', vaccinations: 125300, target: 120000, coverage: 92.5 },
      { month: 'Aoû', vaccinations: 119800, target: 118000, coverage: 92.9 },
      { month: 'Sep', vaccinations: 127500, target: 122000, coverage: 93.4 },
      { month: 'Oct', vaccinations: 132400, target: 125000, coverage: 93.9 },
      { month: 'Nov', vaccinations: 128900, target: 126000, coverage: 94.3 },
      { month: 'Déc', vaccinations: 146380, target: 130000, coverage: 94.7 },
    ];
  }
  return data;
}

// ─── Agent Payslips ─────────────────────────────────────────
export async function getAgentPayslips() {
  const { data } = await supabase
    .from('agent_payslips')
    .select('*')
    .order('payment_date', { ascending: false });
  return data ?? [];
}

export async function getMyPayslips(userId: string) {
  const { data } = await supabase
    .from('payslips')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  return data ?? [];
}

// ─── Agent Evolution ────────────────────────────────────────
export async function getAgentEvolution() {
  const { data } = await supabase
    .from('agent_evolution')
    .select('*')
    .order('performance', { ascending: false });
  if (!data || data.length === 0) {
    return [
      { agent_id: 'AGT001', name: 'Amadou Diallo',    position: 'Agent de Terrain Senior',  region: "Afrique de l'Ouest", missions_completed: 156, performance: 94.5, trend: 'up' },
      { agent_id: 'AGT002', name: 'Fatima Ndiaye',    position: 'Coordinatrice Régionale',   region: 'Afrique Centrale',   missions_completed: 203, performance: 97.2, trend: 'up' },
      { agent_id: 'AGT003', name: 'Jean-Pierre Mbeki',position: 'Logisticien Senior',         region: "Afrique de l'Est",   missions_completed: 98,  performance: 89.3, trend: 'stable' },
      { agent_id: 'AGT004', name: 'Aisha Omar',       position: 'Agent de Terrain',           region: "Afrique du Nord",    missions_completed: 45,  performance: 78.6, trend: 'up' },
      { agent_id: 'AGT005', name: 'Carlos Mendez',    position: 'Coordinateur Terrain',       region: 'Afrique Australe',   missions_completed: 178, performance: 92.1, trend: 'stable' },
    ];
  }
  return data;
}

// ─── Dashboard Staff Stats ──────────────────────────────────
export async function getStaffDashboardStats() {
  const [apps, jobs, kpi] = await Promise.all([
    supabase.from('applications').select('status'),
    supabase.from('jobs').select('is_active').eq('is_active', true),
    getKpiStats(),
  ]);
  const applications = apps.data ?? [];
  return {
    total:     applications.length,
    pending:   applications.filter(a => a.status === 'pending').length,
    selected:  applications.filter(a => a.status === 'selected').length,
    rejected:  applications.filter(a => a.status === 'rejected').length,
    openJobs:  (jobs.data ?? []).length,
    kpi,
  };
}
