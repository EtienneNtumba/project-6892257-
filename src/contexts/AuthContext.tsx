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
