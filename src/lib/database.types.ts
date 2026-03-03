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
