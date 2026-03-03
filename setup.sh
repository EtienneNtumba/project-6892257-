#!/bin/bash
# =============================================================
# setup.sh — Intégration Supabase pour OMS Polio
# Usage : bash setup.sh
# À exécuter depuis la racine du projet :
#   /Users/etiennekabongo/Downloads/project-6892257/
# =============================================================

set -e

PROJECT_ROOT="$(pwd)"
SRC="$PROJECT_ROOT/src"

echo ""
echo "🚀 OMS Polio — Intégration Supabase"
echo "📁 Projet : $PROJECT_ROOT"
echo ""

# Vérifie qu'on est bien dans le bon répertoire
if [ ! -f "$PROJECT_ROOT/package.json" ]; then
  echo "❌ Erreur : package.json introuvable."
  echo "   Lance ce script depuis la racine du projet."
  exit 1
fi

# ── Création des dossiers manquants ───────────────────────────
echo "📂 Création des dossiers..."
mkdir -p "$SRC/lib"
mkdir -p "$SRC/services"
mkdir -p "$SRC/contexts"
mkdir -p "$SRC/store"
mkdir -p "$SRC/pages/login"
mkdir -p "$SRC/pages/register"
mkdir -p "$SRC/pages/user/applications"
mkdir -p "$SRC/pages/staff/dashboard"
mkdir -p "$SRC/pages/staff/candidates"

# ── .env.example ─────────────────────────────────────────────
echo "📝 Création de .env.example..."
cat > "$PROJECT_ROOT/.env.example" << 'EOF'
# Supabase — copie ce fichier en .env et remplace les valeurs
# Trouve ces valeurs dans : Supabase Dashboard → Settings → API

VITE_SUPABASE_URL=https://VOTRE_PROJECT_ID.supabase.co
VITE_SUPABASE_ANON_KEY=VOTRE_ANON_KEY
EOF

# Crée .env seulement s'il n'existe pas encore
if [ ! -f "$PROJECT_ROOT/.env" ]; then
  cp "$PROJECT_ROOT/.env.example" "$PROJECT_ROOT/.env"
  echo "   ✅ .env créé — pense à remplir tes clés Supabase !"
else
  echo "   ℹ️  .env déjà présent, non écrasé"
fi

# ── src/lib/supabase.ts ───────────────────────────────────────
echo "📝 src/lib/supabase.ts..."
cat > "$SRC/lib/supabase.ts" << 'EOF'
import { createClient } from '@supabase/supabase-js';
import type { Database } from './database.types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY in .env');
}

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey);
EOF

# ── src/lib/database.types.ts ────────────────────────────────
echo "📝 src/lib/database.types.ts..."
cat > "$SRC/lib/database.types.ts" << 'EOF'
export type UserRole = 'user' | 'staff';
export type ApplicationStatus = 'pending' | 'reviewing' | 'selected' | 'rejected' | 'hired';
export type JobType = 'CDI' | 'CDD 12 mois' | 'CDD 18 mois' | 'CDD 24 mois';
export type JobCategory = 'Terrain' | 'Coordination' | 'Logistique' | 'Santé publique';
export type JobRegion = 'Afrique' | 'Asie' | 'Moyen-Orient' | 'Europe' | 'Amériques';
export type PaymentStatus = 'paid' | 'pending' | 'failed' | 'cancelled';
export type PayslipStatus = 'available' | 'pending';
export type MissionStatus = 'completed' | 'in_progress' | 'planned' | 'cancelled';
export type NotificationType =
  | 'application_received' | 'application_selected' | 'application_rejected'
  | 'payment_processed' | 'new_job' | 'mission_update' | 'system';

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: { id: string; email: string; first_name: string; last_name: string; role: UserRole; phone: string | null; country: string | null; specialty: string | null; avatar_url: string | null; created_at: string; updated_at: string; };
        Insert: Omit<Database['public']['Tables']['profiles']['Row'], 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['profiles']['Insert']>;
      };
      jobs: {
        Row: { id: number; title: string; location: string; region: JobRegion; type: JobType; category: JobCategory; salary_range: string | null; experience: string | null; description: string | null; requirements: string[] | null; is_urgent: boolean; is_active: boolean; deadline: string | null; created_by: string | null; created_at: string; updated_at: string; };
        Insert: Omit<Database['public']['Tables']['jobs']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['jobs']['Insert']>;
      };
      applications: {
        Row: { id: number; job_id: number; user_id: string; first_name: string; last_name: string; email: string; phone: string | null; country: string | null; region: string | null; position: string | null; specialty: string | null; experience: string | null; education: string | null; availability: string | null; expected_salary: string | null; motivation: string | null; cv_url: string | null; cv_file_name: string | null; photo_url: string | null; photo_file_name: string | null; status: ApplicationStatus; staff_notes: string | null; applied_at: string; updated_at: string; };
        Insert: Omit<Database['public']['Tables']['applications']['Row'], 'id' | 'applied_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['applications']['Insert']>;
      };
      payments: {
        Row: { id: number; reference: string; user_id: string; period: string; period_date: string; amount: number; currency: string; payment_method: string | null; status: PaymentStatus; paid_at: string | null; created_at: string; updated_at: string; };
        Insert: Omit<Database['public']['Tables']['payments']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['payments']['Insert']>;
      };
      payslips: {
        Row: { id: number; reference: string; user_id: string; payment_id: number | null; month: string; slip_date: string; gross_amount: number; net_amount: number; deductions: number; currency: string; file_url: string | null; status: PayslipStatus; created_at: string; };
        Insert: Omit<Database['public']['Tables']['payslips']['Row'], 'id' | 'deductions' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['payslips']['Insert']>;
      };
      mission_reports: {
        Row: { id: number; reference: string; mission_id: number | null; title: string; region: string; country: string | null; district: string | null; report_date: string; children_vaccinated: number; target_count: number | null; coverage_rate: number | null; field_hours: number | null; agent_count: number | null; status: MissionStatus; observations: string | null; submitted_by: string | null; created_at: string; updated_at: string; };
        Insert: Omit<Database['public']['Tables']['mission_reports']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['mission_reports']['Insert']>;
      };
      kpi_stats: {
        Row: { id: number; period: string; period_date: string; missions_completed: number; children_vaccinated: number; coverage_rate: number | null; field_hours: number; target_vaccinations: number | null; created_at: string; };
        Insert: Omit<Database['public']['Tables']['kpi_stats']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['kpi_stats']['Insert']>;
      };
      regional_stats: {
        Row: { id: number; region: string; period: string; children_vaccinated: number; coverage_percentage: number | null; active_agents: number; created_at: string; };
        Insert: Omit<Database['public']['Tables']['regional_stats']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['regional_stats']['Insert']>;
      };
      notifications: {
        Row: { id: number; user_id: string; type: NotificationType; title: string; message: string; is_read: boolean; link: string | null; metadata: Record<string, unknown> | null; created_at: string; };
        Insert: Omit<Database['public']['Tables']['notifications']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['notifications']['Insert']>;
      };
    };
  };
}

export type Profile       = Database['public']['Tables']['profiles']['Row'];
export type Job           = Database['public']['Tables']['jobs']['Row'];
export type Application   = Database['public']['Tables']['applications']['Row'];
export type Payment       = Database['public']['Tables']['payments']['Row'];
export type Payslip       = Database['public']['Tables']['payslips']['Row'];
export type MissionReport = Database['public']['Tables']['mission_reports']['Row'];
export type KpiStats      = Database['public']['Tables']['kpi_stats']['Row'];
export type RegionalStat  = Database['public']['Tables']['regional_stats']['Row'];
export type Notification  = Database['public']['Tables']['notifications']['Row'];
EOF

# ── src/contexts/AuthContext.tsx ─────────────────────────────
echo "📝 src/contexts/AuthContext.tsx..."
cat > "$SRC/contexts/AuthContext.tsx" << 'EOF'
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { supabase } from '../lib/supabase';
import type { Profile, UserRole } from '../lib/database.types';

export type { UserRole };

export interface User {
  id: string; email: string; firstName: string; lastName: string; role: UserRole;
  phone?: string; country?: string; specialty?: string; avatar?: string;
}

interface AuthContextType {
  user: User | null; isAuthenticated: boolean; loading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  register: (userData: Partial<User>, password: string) => Promise<boolean>;
  updateUser: (userData: User) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function profileToUser(profile: Profile): User {
  return {
    id: profile.id, email: profile.email,
    firstName: profile.first_name, lastName: profile.last_name, role: profile.role,
    phone: profile.phone ?? undefined, country: profile.country ?? undefined,
    specialty: profile.specialty ?? undefined,
    avatar: profile.avatar_url ??
      `https://ui-avatars.com/api/?name=${encodeURIComponent(profile.first_name + ' ' + profile.last_name)}&background=14b8a6&color=fff`,
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser]       = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  async function loadProfile(userId: string) {
    const { data, error } = await supabase.from('profiles').select('*').eq('id', userId).single();
    if (!error && data) setUser(profileToUser(data));
    else setUser(null);
  }

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) loadProfile(session.user.id).finally(() => setLoading(false));
      else setLoading(false);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) loadProfile(session.user.id);
      else setUser(null);
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error || !data.user) return false;
    await loadProfile(data.user.id);
    return true;
  };

  const logout = async () => { await supabase.auth.signOut(); setUser(null); };

  const register = async (userData: Partial<User>, password: string): Promise<boolean> => {
    if (!userData.email || !userData.firstName || !userData.lastName) return false;
    const { data, error } = await supabase.auth.signUp({
      email: userData.email, password,
      options: { data: { first_name: userData.firstName, last_name: userData.lastName, role: userData.role ?? 'user' } },
    });
    if (error || !data.user) return false;
    await supabase.from('profiles').update({ phone: userData.phone ?? null, country: userData.country ?? null, specialty: userData.specialty ?? null }).eq('id', data.user.id);
    await loadProfile(data.user.id);
    return true;
  };

  const updateUser = async (userData: User): Promise<void> => {
    const { error } = await supabase.from('profiles').update({
      first_name: userData.firstName, last_name: userData.lastName,
      phone: userData.phone ?? null, country: userData.country ?? null,
      specialty: userData.specialty ?? null, avatar_url: userData.avatar ?? null,
    }).eq('id', userData.id);
    if (!error) setUser(userData);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, loading, login, logout, register, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
}
EOF

# ── src/contexts/NotificationsContext.tsx ────────────────────
echo "📝 src/contexts/NotificationsContext.tsx..."
cat > "$SRC/contexts/NotificationsContext.tsx" << 'EOF'
import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { useAuth } from './AuthContext';
import { getNotifications, markAsRead as markAsReadSvc, markAllAsRead as markAllAsReadSvc, sendNotification, subscribeToNotifications } from '../services/notifications';
import type { Notification } from '../lib/database.types';

interface NotificationsContextType {
  notifications: Notification[]; unreadCount: number;
  addNotification: (data: { candidateId: string; candidateName: string; jobTitle: string; jobId: string }) => void;
  markAsRead: (id: string) => void; markAllAsRead: () => void;
  showToast: boolean; setShowToast: (show: boolean) => void;
  latestNotification: Notification | null;
}

const NotificationsContext = createContext<NotificationsContextType | undefined>(undefined);

export function NotificationsProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [showToast, setShowToast]         = useState(false);
  const [latestNotification, setLatest]   = useState<Notification | null>(null);

  const load = useCallback(async () => {
    if (!user) { setNotifications([]); return; }
    try { setNotifications(await getNotifications(user.id)); }
    catch (err) { console.error(err); }
  }, [user]);

  useEffect(() => { load(); }, [load]);

  useEffect(() => {
    if (!user) return;
    return subscribeToNotifications(user.id, (n) => {
      setNotifications(prev => [n, ...prev]);
      setLatest(n); setShowToast(true);
      setTimeout(() => setShowToast(false), 5000);
    });
  }, [user]);

  const addNotification = async (data: { candidateId: string; candidateName: string; jobTitle: string; jobId: string }) => {
    if (!user) return;
    await sendNotification(data.candidateId, 'application_received', 'Nouvelle candidature reçue', `${data.candidateName} a postulé pour : ${data.jobTitle}`, '/staff/applications');
  };

  const markAsRead = async (id: string) => {
    await markAsReadSvc(Number(id));
    setNotifications(prev => prev.map(n => n.id === Number(id) ? { ...n, is_read: true } : n));
  };

  const markAllAsRead = async () => {
    if (!user) return;
    await markAllAsReadSvc(user.id);
    setNotifications(prev => prev.map(n => ({ ...n, is_read: true })));
  };

  return (
    <NotificationsContext.Provider value={{ notifications, unreadCount: notifications.filter(n => !n.is_read).length, addNotification, markAsRead, markAllAsRead, showToast, setShowToast, latestNotification }}>
      {children}
    </NotificationsContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(NotificationsContext);
  if (!context) throw new Error('useNotifications must be used within NotificationsProvider');
  return context;
}
EOF

# ── src/services/jobs.ts ─────────────────────────────────────
echo "📝 src/services/jobs.ts..."
cat > "$SRC/services/jobs.ts" << 'EOF'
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
EOF

# ── src/services/applications.ts ────────────────────────────
echo "📝 src/services/applications.ts..."
cat > "$SRC/services/applications.ts" << 'EOF'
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
EOF

# ── src/services/payments.ts ─────────────────────────────────
echo "📝 src/services/payments.ts..."
cat > "$SRC/services/payments.ts" << 'EOF'
import { supabase } from '../lib/supabase';
import type { Payment, Payslip } from '../lib/database.types';
export type { Payment, Payslip };

export async function getMyPayments(userId: string): Promise<Payment[]> {
  const { data, error } = await supabase.from('payments').select('*').eq('user_id', userId).order('period_date', { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function getMyPayslips(userId: string): Promise<Payslip[]> {
  const { data, error } = await supabase.from('payslips').select('*').eq('user_id', userId).order('slip_date', { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function getFinancialSummary(userId: string) {
  const payments = await getMyPayments(userId);
  const totalEarned = payments.filter(p => p.status === 'paid').reduce((sum, p) => sum + p.amount, 0);
  const pending = payments.find(p => p.status === 'pending');
  return { totalEarned, currentBalance: totalEarned, nextPayment: pending ? { amount: pending.amount, date: pending.period_date } : null, totalPayslips: payments.length };
}

export async function getAllAgentsPayments() {
  const { data, error } = await supabase.from('payments').select('*, agent:profiles(first_name, last_name, country, specialty)').order('period_date', { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function createPayment(payment: Omit<Payment, 'id' | 'created_at' | 'updated_at'>): Promise<Payment> {
  const { data, error } = await supabase.from('payments').insert(payment).select().single();
  if (error) throw error;
  return data;
}

export async function updatePaymentStatus(id: number, status: Payment['status'], paidAt?: string): Promise<void> {
  const { error } = await supabase.from('payments').update({ status, paid_at: paidAt ?? null }).eq('id', id);
  if (error) throw error;
}
EOF

# ── src/services/reports.ts ──────────────────────────────────
echo "📝 src/services/reports.ts..."
cat > "$SRC/services/reports.ts" << 'EOF'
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
EOF

# ── src/services/notifications.ts ───────────────────────────
echo "📝 src/services/notifications.ts..."
cat > "$SRC/services/notifications.ts" << 'EOF'
import { supabase } from '../lib/supabase';
import type { Notification, NotificationType } from '../lib/database.types';
export type { Notification };

export async function getNotifications(userId: string): Promise<Notification[]> {
  const { data, error } = await supabase.from('notifications').select('*').eq('user_id', userId).order('created_at', { ascending: false }).limit(50);
  if (error) throw error;
  return data ?? [];
}

export async function markAsRead(id: number): Promise<void> {
  const { error } = await supabase.from('notifications').update({ is_read: true }).eq('id', id);
  if (error) throw error;
}

export async function markAllAsRead(userId: string): Promise<void> {
  const { error } = await supabase.from('notifications').update({ is_read: true }).eq('user_id', userId).eq('is_read', false);
  if (error) throw error;
}

export async function sendNotification(userId: string, type: NotificationType, title: string, message: string, link?: string, metadata?: Record<string, unknown>): Promise<void> {
  const { error } = await supabase.from('notifications').insert({ user_id: userId, type, title, message, link: link ?? null, metadata: metadata ?? null, is_read: false });
  if (error) throw error;
}

export function subscribeToNotifications(userId: string, onNew: (notification: Notification) => void) {
  const channel = supabase.channel(`notifications:${userId}`)
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'notifications', filter: `user_id=eq.${userId}` }, (payload) => onNew(payload.new as Notification))
    .subscribe();
  return () => supabase.removeChannel(channel);
}
EOF

# ── src/store/jobsStore.ts ───────────────────────────────────
echo "📝 src/store/jobsStore.ts..."
cat > "$SRC/store/jobsStore.ts" << 'EOF'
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
EOF

# ── src/pages/login/page.tsx ─────────────────────────────────
echo "📝 src/pages/login/page.tsx..."
cat > "$SRC/pages/login/page.tsx" << 'EOF'
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useTranslation } from 'react-i18next';
import { supabase } from '../../lib/supabase';

export default function LoginPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(''); setLoading(true);
    const success = await login(email, password);
    if (!success) { setError('Email ou mot de passe incorrect.'); setLoading(false); return; }
    const { data } = await supabase.auth.getSession();
    if (!data.session) { setLoading(false); return; }
    const { data: profile } = await supabase.from('profiles').select('role').eq('id', data.session.user.id).single();
    setLoading(false);
    navigate(profile?.role === 'staff' ? '/staff' : '/user/profile');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-emerald-50 flex items-center justify-center px-6 py-12">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center space-x-3 cursor-pointer">
            <div className="w-12 h-12 bg-teal-500 rounded-lg flex items-center justify-center"><i className="ri-hospital-line text-2xl text-white"></i></div>
            <div className="text-left"><h1 className="text-xl font-bold text-gray-900">OMS Polio</h1><p className="text-xs text-gray-600">{t('nav.candidate')}</p></div>
          </Link>
        </div>
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">{t('login.title')}</h2>
            <p className="text-gray-600">{t('login.subtitle')}</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-lg">{error}</div>}
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">{t('login.email')}</label>
              <input type="email" id="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full px-4 py-3 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all" placeholder={t('login.emailPlaceholder')} required />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">{t('login.password')}</label>
              <input type="password" id="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full px-4 py-3 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all" placeholder={t('login.passwordPlaceholder')} required />
            </div>
            <div className="flex items-center justify-between">
              <label className="flex items-center cursor-pointer"><input type="checkbox" className="w-4 h-4 text-teal-600 border-gray-300 rounded focus:ring-teal-500 cursor-pointer" /><span className="ml-2 text-sm text-gray-700">{t('login.rememberMe')}</span></label>
              <a href="#" className="text-sm font-semibold text-teal-600 hover:text-teal-700 cursor-pointer">{t('login.forgotPassword')}</a>
            </div>
            <button type="submit" disabled={loading} className="w-full px-6 py-3 text-base font-semibold text-white bg-teal-600 rounded-lg hover:bg-teal-700 transition-all shadow-lg disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer">
              {loading ? 'Connexion...' : t('login.submit')}
            </button>
          </form>
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">{t('login.noAccount')}{' '}<Link to="/register" className="font-semibold text-teal-600 hover:text-teal-700 cursor-pointer">{t('login.register')}</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
}
EOF

# ── src/pages/register/page.tsx ──────────────────────────────
echo "📝 src/pages/register/page.tsx..."
cat > "$SRC/pages/register/page.tsx" << 'EOF'
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useTranslation } from 'react-i18next';

export default function RegisterPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { register } = useAuth();
  const [formData, setFormData] = useState({ accountType: 'user', firstName: '', lastName: '', email: '', phone: '', country: '', region: '', password: '', confirmPassword: '', acceptTerms: false });
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setError('');
    if (formData.password !== formData.confirmPassword) { setError('Les mots de passe ne correspondent pas.'); return; }
    if (formData.password.length < 6) { setError('Le mot de passe doit contenir au moins 6 caractères.'); return; }
    setLoading(true);
    const success = await register({ email: formData.email, firstName: formData.firstName, lastName: formData.lastName, role: formData.accountType as 'user' | 'staff', phone: formData.phone, country: formData.country }, formData.password);
    setLoading(false);
    if (!success) { setError("L'inscription a échoué. Cet email est peut-être déjà utilisé."); return; }
    navigate(formData.accountType === 'staff' ? '/staff' : '/user/profile');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-emerald-50 flex items-center justify-center px-6 py-12">
      <div className="max-w-2xl w-full">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center space-x-3 cursor-pointer">
            <div className="w-12 h-12 bg-teal-500 rounded-lg flex items-center justify-center"><i className="ri-hospital-line text-2xl text-white"></i></div>
            <div className="text-left"><h1 className="text-xl font-bold text-gray-900">OMS Polio</h1><p className="text-xs text-gray-600">{t('nav.candidate')}</p></div>
          </Link>
        </div>
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8"><h2 className="text-3xl font-bold text-gray-900 mb-2">{t('register.title')}</h2><p className="text-gray-600">{t('register.subtitle')}</p></div>
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-lg">{error}</div>}
            <div><label className="block text-sm font-semibold text-gray-700 mb-2">{t('register.accountType')}</label>
              <select name="accountType" value={formData.accountType} onChange={handleChange} className="w-full px-4 py-3 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 cursor-pointer">
                <option value="user">{t('register.candidate')}</option><option value="staff">{t('register.staff')}</option>
              </select></div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><label className="block text-sm font-semibold text-gray-700 mb-2">{t('register.firstName')}</label><input type="text" name="firstName" value={formData.firstName} onChange={handleChange} className="w-full px-4 py-3 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500" placeholder={t('register.firstNamePlaceholder')} required /></div>
              <div><label className="block text-sm font-semibold text-gray-700 mb-2">{t('register.lastName')}</label><input type="text" name="lastName" value={formData.lastName} onChange={handleChange} className="w-full px-4 py-3 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500" placeholder={t('register.lastNamePlaceholder')} required /></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><label className="block text-sm font-semibold text-gray-700 mb-2">{t('register.email')}</label><input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-3 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500" placeholder={t('register.emailPlaceholder')} required /></div>
              <div><label className="block text-sm font-semibold text-gray-700 mb-2">{t('register.phone')}</label><input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full px-4 py-3 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500" placeholder={t('register.phonePlaceholder')} /></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><label className="block text-sm font-semibold text-gray-700 mb-2">{t('register.country')}</label>
                <select name="country" value={formData.country} onChange={handleChange} className="w-full px-4 py-3 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 cursor-pointer" required>
                  <option value="">{t('register.countryPlaceholder')}</option>
                  {['france','senegal','cotedivoire','cameroon','mali','burkina','niger','benin','togo','guinea','congo','drc','chad','car','gabon','madagascar','other'].map(c => <option key={c} value={c}>{t(`register.countries.${c}`)}</option>)}
                </select></div>
              <div><label className="block text-sm font-semibold text-gray-700 mb-2">{t('register.region')}</label><input type="text" name="region" value={formData.region} onChange={handleChange} className="w-full px-4 py-3 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500" placeholder={t('register.regionPlaceholder')} /></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><label className="block text-sm font-semibold text-gray-700 mb-2">{t('register.password')}</label><input type="password" name="password" value={formData.password} onChange={handleChange} className="w-full px-4 py-3 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500" placeholder={t('register.passwordPlaceholder')} required /></div>
              <div><label className="block text-sm font-semibold text-gray-700 mb-2">{t('register.confirmPassword')}</label><input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} className="w-full px-4 py-3 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500" placeholder={t('register.confirmPasswordPlaceholder')} required /></div>
            </div>
            <div><label className="flex items-start cursor-pointer"><input type="checkbox" name="acceptTerms" checked={formData.acceptTerms} onChange={handleChange} className="w-4 h-4 text-teal-600 border-gray-300 rounded mt-1 cursor-pointer" required /><span className="ml-2 text-sm text-gray-700">{t('register.terms')}</span></label></div>
            <button type="submit" disabled={loading} className="w-full px-6 py-3 text-base font-semibold text-white bg-teal-600 rounded-lg hover:bg-teal-700 transition-all shadow-lg disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer">
              {loading ? 'Inscription...' : t('register.submit')}
            </button>
          </form>
          <div className="mt-6 text-center"><p className="text-sm text-gray-600">{t('register.hasAccount')}{' '}<Link to="/login" className="font-semibold text-teal-600 hover:text-teal-700 cursor-pointer">{t('register.login')}</Link></p></div>
        </div>
      </div>
    </div>
  );
}
EOF

# ── src/pages/staff/dashboard/page.tsx ──────────────────────
echo "📝 src/pages/staff/dashboard/page.tsx..."
cat > "$SRC/pages/staff/dashboard/page.tsx" << 'EOF'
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
EOF

# ── Résumé ────────────────────────────────────────────────────
echo ""
echo "✅ Intégration Supabase terminée !"
echo ""
echo "📋 Fichiers créés / mis à jour :"
echo "   .env.example"
echo "   .env (si nouveau)"
echo "   src/lib/supabase.ts"
echo "   src/lib/database.types.ts"
echo "   src/contexts/AuthContext.tsx"
echo "   src/contexts/NotificationsContext.tsx"
echo "   src/services/jobs.ts"
echo "   src/services/applications.ts"
echo "   src/services/payments.ts"
echo "   src/services/reports.ts"
echo "   src/services/notifications.ts"
echo "   src/store/jobsStore.ts"
echo "   src/pages/login/page.tsx"
echo "   src/pages/register/page.tsx"
echo "   src/pages/staff/dashboard/page.tsx"
echo ""
echo "⚠️  N'oublie pas de remplir .env avec tes clés Supabase !"
echo "   VITE_SUPABASE_URL=..."
echo "   VITE_SUPABASE_ANON_KEY=..."
echo ""
echo "🚀 Puis lance : npm run dev"
