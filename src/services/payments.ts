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
