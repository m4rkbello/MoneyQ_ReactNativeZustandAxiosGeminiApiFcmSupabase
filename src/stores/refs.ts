import { useCallback } from "react";
import { create } from "zustand";

import { supabase } from "@/lib/supabase";
import type { FieldDef, LabelOf } from "@/modules/types";
import { registerReset } from "./createCrudStore";

export type RefOption = { id: string; label: string };

interface RefState {
  options: Record<string, RefOption[]>;
  load: (fields: FieldDef[]) => Promise<void>;
}

export const useRefs = create<RefState>()((set) => ({
  options: {},
  load: async (fields) => {
    const wanted = new Map<string, string>();
    for (const f of fields)
      if (f.type === "ref") wanted.set(f.table, f.labelColumn);
    await Promise.all(
      [...wanted].map(async ([table, col]) => {
        const { data } = await supabase
          .from(table)
          .select(`id, ${col}`)
          .order(col)
          .limit(500);
        const list = (data ?? []).map((r: any) => ({
          id: r.id as string,
          label: String(r[col]),
        }));
        set((s) => ({ options: { ...s.options, [table]: list } }));
      }),
    );
  },
}));

registerReset(() => useRefs.setState({ options: {} }));

export function useLabelOf(): LabelOf {
  const options = useRefs((s) => s.options);
  return useCallback(
    (table, id) => options[table]?.find((o) => o.id === id)?.label ?? "—",
    [options],
  );
}
