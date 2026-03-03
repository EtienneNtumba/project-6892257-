import { useState, useEffect, useCallback } from 'react';
import { getAllJobs, createJob, updateJob as updateJobSvc, deactivateJob } from '../services/jobs';
import type { Job } from '../lib/database.types';

export type JobPost = Job & {
  status: 'open' | 'closed' | 'urgent';
  level?: string; duration?: string; salaryMin?: string; salaryMax?: string;
  responsibilities?: string; profile?: string; benefits?: string;
  deadline?: string; publishedDate?: string;
};

function jobToJobPost(job: Job): JobPost {
  return { ...job, status: !job.is_active ? 'closed' : job.is_urgent ? 'urgent' : 'open', duration: job.type, deadline: job.deadline ?? undefined, publishedDate: job.created_at?.split('T')[0] };
}

export function useJobs() {
  const [jobs, setJobs]       = useState<JobPost[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    setLoading(true);
    try { setJobs((await getAllJobs()).map(jobToJobPost)); }
    catch (err) { console.error('Erreur chargement jobs:', err); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  const add = async (jobData: Omit<JobPost, 'id' | 'created_at' | 'updated_at' | 'publishedDate'>) => {
    const newJob = await createJob({ title: jobData.title, location: jobData.location, region: (jobData.region as Job['region']) ?? 'Afrique', type: (jobData.type as Job['type']) ?? 'CDD 12 mois', category: (jobData.category as Job['category']) ?? 'Terrain', salary_range: jobData.salaryMin && jobData.salaryMax ? `${jobData.salaryMin}-${jobData.salaryMax} USD/mois` : null, experience: jobData.experience ?? null, description: jobData.description ?? null, requirements: null, is_urgent: jobData.status === 'urgent', is_active: jobData.status !== 'closed', deadline: jobData.deadline ?? null, created_by: null });
    await refresh();
    return jobToJobPost(newJob);
  };

  const update = async (id: string, data: Partial<JobPost>) => {
    await updateJobSvc(Number(id), { title: data.title, location: data.location, description: data.description, is_urgent: data.status === 'urgent', is_active: data.status !== 'closed', deadline: data.deadline ?? null });
    await refresh();
  };

  const remove = async (id: string) => { await deactivateJob(Number(id)); await refresh(); };

  return { jobs, loading, add, update, remove, refresh };
}

export function getJobs(): JobPost[] { return []; }
export function saveJobs(_jobs: JobPost[]): void { console.warn('saveJobs() déprécié'); }
export function addJob(_job: Omit<JobPost, 'id' | 'publishedDate'>): JobPost { throw new Error('Utiliser useJobs().add()'); }
export function updateJob(_id: string, _data: Partial<JobPost>): void { throw new Error('Utiliser useJobs().update()'); }
export function deleteJob(_id: string): void { throw new Error('Utiliser useJobs().remove()'); }
