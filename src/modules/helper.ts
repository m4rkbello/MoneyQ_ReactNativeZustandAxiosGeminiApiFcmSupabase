import type { CrudModule, Option } from "./types";

/** Keeps each module strongly typed internally while the registry can hold them all. */
export const defineModule = <Row, Input>(m: CrudModule<Row, Input>) =>
  m as unknown as CrudModule;

export const opts = (...values: string[]): Option[] =>
  values.map((value) => ({ value, label: value.replace(/_/g, " ") }));
