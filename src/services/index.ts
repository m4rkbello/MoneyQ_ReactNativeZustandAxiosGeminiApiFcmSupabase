import { supabase } from '../lib/supabase';

const unwrap = <T>({ data, error }: { data: T; error: any }) => { if (error) throw error; return data; };

export const signIn = async (email: string, password: string) =>
  unwrap(await supabase.auth.signInWithPassword({ email, password }));
export const signUp = async (email: string, password: string) =>
  unwrap(await supabase.auth.signUp({ email, password }));
export const getAccounts = async () => unwrap(await supabase.from('v_account_balances').select('*'));
export const getTransactions = async () =>
  unwrap(await supabase.from('transactions').select('*').order('occurred_on', { ascending: false }).limit(100));
export const addTransaction = async (t: Record<string, unknown>) =>
  unwrap(await supabase.from('transactions').insert(t).select().single());
export const generateInsights = async () => unwrap(await supabase.functions.invoke('generate-insights'));
