import { useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useAccounts, useInsights, useTransactions } from '../stores';

export function useRealtime(uid?: string) {
  useEffect(() => {
    if (!uid) return;
    const ch = supabase.channel(`live:${uid}`);
    for (const [table, store] of [['transactions', useTransactions], ['accounts', useAccounts]] as const) {
      const apply = (p: any) => store.getState().applyChange(p);
      const filter = `user_id=eq.${uid}`;
      ch.on('postgres_changes', { event: 'INSERT', schema: 'public', table, filter }, apply)
        .on('postgres_changes', { event: 'UPDATE', schema: 'public', table, filter }, apply)
        // delete events can't be filtered
        .on('postgres_changes', { event: 'DELETE', schema: 'public', table }, apply);
    }
    ch.on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'ai_insights', filter: `user_id=eq.${uid}` },
      (p) => useInsights.getState().add(p.new as any)).subscribe();
    return () => { supabase.removeChannel(ch); };
  }, [uid]);
}
