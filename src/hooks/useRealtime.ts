import { useEffect } from "react";

import { supabase } from "@/lib/supabase";
import { useAccounts, useAiInsights, useTransactions } from "@/stores";

type Refetchable = {
  getState: () => { fetch: (m?: "silent") => Promise<void> };
};

export function useRealtime(uid?: string) {
  useEffect(() => {
    if (!uid) return;
    const ch = supabase.channel(`live:${uid}`);
    const refetch = (store: Refetchable) => () =>
      void store.getState().fetch("silent");

    const watch = (table: string, store: Refetchable) => {
      const filter = `user_id=eq.${uid}`;
      const run = refetch(store);
      ch.on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table, filter },
        run,
      )
        .on(
          "postgres_changes",
          { event: "UPDATE", schema: "public", table, filter },
          run,
        )
        // delete events can't be filtered
        .on(
          "postgres_changes",
          { event: "DELETE", schema: "public", table },
          run,
        );
    };

    watch("transactions", useTransactions);
    watch("accounts", useAccounts);
    watch("ai_insights", useAiInsights);
    ch.subscribe();

    return () => {
      supabase.removeChannel(ch);
    };
  }, [uid]);
}
