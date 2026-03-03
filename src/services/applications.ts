import { supabase } from '../lib/supabase';
import type { Application, ApplicationStatus } from '../lib/database.types';
export type { Application };

export interface ApplicationWithJob extends Application {
  job: { title: string; location: string; category: string } | null;
}

export async function getMyApplications(userId: string): Promise<ApplicationWithJob[]> {
  const { data, error } = await supabase.from('applications').select('*, job:jobs(title, location, category)').eq('user_id', userId).order('applied_at', { ascending: false });
  if (error) throw error;
  return (data ?? []) as ApplicationWithJob[];
}

export async function getAllApplications(): Promise<ApplicationWithJob[]> {
  const { data, error } = await supabase.from('applications').select('*, job:jobs(title, location, category)').order('applied_at', { ascending: false });
  if (error) throw error;
  return (data ?? []) as ApplicationWithJob[];
}

export async function submitApplication(application: Omit<Application, 'id' | 'applied_at' | 'updated_at' | 'status' | 'staff_notes'>, languages: string[]): Promise<Application> {
  const { data, error } = await supabase.from('applications').insert({ ...application, status: 'pending' }).select().single();
  if (error) throw error;
  if (languages.length > 0) await supabase.from('application_languages').insert(languages.map(language => ({ application_id: data.id, language })));
  return data;
}

export async function uploadApplicationFile(userId: string, file: File, bucket: 'cvs' | 'photos'): Promise<string> {
  const ext = file.name.split('.').pop();
  const path = `${userId}/${Date.now()}.${ext}`;
  const { error } = await supabase.storage.from(bucket).upload(path, file, { upsert: true });
  if (error) throw error;
  return supabase.storage.from(bucket).getPublicUrl(path).data.publicUrl;
}

export async function updateApplicationStatus(id: number, status: ApplicationStatus, staffNotes?: string): Promise<void> {
  const { error } = await supabase.from('applications').update({ status, staff_notes: staffNotes ?? null }).eq('id', id);
  if (error) throw error;
}

export async function hasApplied(userId: string, jobId: number): Promise<boolean> {
  const { count } = await supabase.from('applications').select('id', { count: 'exact', head: true }).eq('user_id', userId).eq('job_id', jobId);
  return (count ?? 0) > 0;
}
