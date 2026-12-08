// src/modules/helpers.ts
import { supabase } from "@/lib/supabase"; // adjust to your client

export type ModuleConfig<Row, Input> = {
  table: string;
  label?: string;
  fields?: unknown[];
  // add whatever other keys your modules pass
};

export function defineModule<Row, Input>(config: ModuleConfig<Row, Input>) {
  return {
    ...config,
    async list(): Promise<Row[]> {
      const { data, error } = await supabase.from(config.table).select("*");
      if (error) throw error;
      return (data ?? []) as Row[];
    },
    async create(input: Input): Promise<Row> {
      const { data, error } = await supabase
        .from(config.table)
        .insert(input as never)
        .select()
        .single();
      if (error) throw error;
      return data as Row;
    },
    async update(id: string, input: Partial<Input>): Promise<Row> {
      const { data, error } = await supabase
        .from(config.table)
        .update(input as never)
        .eq("id", id)
        .select()
        .single();
      if (error) throw error;
      return data as Row;
    },
    async remove(id: string) {
      const { error } = await supabase.from(config.table).delete().eq("id", id);
      if (error) throw error;
    },
  };
}

export function opts(values: string[]) {
  return values.map((v) => ({ label: cap(v), value: v }));
}
