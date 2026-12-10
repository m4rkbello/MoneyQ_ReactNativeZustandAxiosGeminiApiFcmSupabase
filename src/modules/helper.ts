import { cap } from "@/utils/format";
import type { CrudModule, Option } from "./types";

export function defineModule<Row, Input>(
  m: CrudModule<Row, Input>,
): CrudModule {
  return m as unknown as CrudModule;
}

export const opts = (...values: string[]): Option[] =>
  values.map((v) => ({ value: v, label: cap(v) }));
