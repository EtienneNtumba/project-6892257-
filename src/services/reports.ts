import { supabase } from '../lib/supabase';
import type { MissionReport, KpiStats, RegionalStat } from '../lib/database.types';
export type { MissionReport, KpiStats, RegionalStat };

export async function getLatestKpis(): Promise<KpiStats | null> {
  const { data, error } = await supabase.from('kpi_stats').select('*').order('period_date', { ascending: false }).limit(1).single();
  if (error) return null;
  return data;
}

export async function getKpiHistory(months = 12): Promise<KpiStats[]> {
  const { data, error } = await supabase.from('kpi_stats').select('*').order('period_date', { ascending: true }).limit(months);
  if (error) throw error;
  return data ?? [];
}

export async function getRegionalStats(period?: string): Promise<RegionalStat[]> {
  let q = supabase.from('regional_stats').select('*').order('children_vaccinated', { ascending: false });
  if (period) q = q.eq('period', period);
  const { data, error } = await q;
  if (error) throw error;
  return data ?? [];
}

export async function getMissionReports(filters?: { region?: string; status?: MissionReport['status']; search?: string }): Promise<MissionReport[]> {
  let q = supabase.from('mission_reports').select('*').order('report_date', { ascending: false });
  if (filters?.region) q = q.eq('region', filters.region);
  if (filters?.status) q = q.eq('status', filters.status);
  if (filters?.search) q = q.ilike('title', `%${filters.search}%`);
  const { data, error } = await q;
  if (error) throw error;
  return data ?? [];
}

export async function createMissionReport(report: Omit<MissionReport, 'id' | 'created_at' | 'updated_at'>): Promise<MissionReport> {
  const { data, error } = await supabase.from('mission_reports').insert(report).select().single();
  if (error) throw error;
  return data;
}
