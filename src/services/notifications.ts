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
