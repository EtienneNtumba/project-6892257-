import { supabase } from '../lib/supabase';
import type { Job, JobCategory, JobRegion } from '../lib/database.types';
export type { Job };

export interface JobFilters { region?: JobRegion; category?: JobCategory; type?: string; isUrgent?: boolean; search?: string; }

export async function getActiveJobs(filters?: JobFilters): Promise<Job[]> {
  let q = supabase.from('jobs').select('*').eq('is_active', true).order('created_at', { ascending: false });
  if (filters?.region)   q = q.eq('region', filters.region);
  if (filters?.category) q = q.eq('category', filters.category);
  if (filters?.type)     q = q.eq('type', filters.type);
  if (filters?.isUrgent) q = q.eq('is_urgent', true);
  if (filters?.search)   q = q.ilike('title', `%${filters.search}%`);
  const { data, error } = await q;
  if (error) throw error;
  return data ?? [];
}

export async function getJobById(id: number): Promise<Job | null> {
  const { data, error } = await supabase.from('jobs').select('*').eq('id', id).single();
  if (error) return null;
  return data;
}

export async function getAllJobs(): Promise<Job[]> {
  const { data, error } = await supabase.from('jobs').select('*').order('created_at', { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function createJob(job: Omit<Job, 'id' | 'created_at' | 'updated_at'>): Promise<Job> {
  const { data, error } = await supabase.from('jobs').insert(job).select().single();
  if (error) throw error;
  return data;
}

export async function updateJob(id: number, updates: Partial<Job>): Promise<Job> {
  const { data, error } = await supabase.from('jobs').update(updates).eq('id', id).select().single();
  if (error) throw error;
  return data;
}

export async function deactivateJob(id: number): Promise<void> {
  const { error } = await supabase.from('jobs').update({ is_active: false }).eq('id', id);
  if (error) throw error;
}
