import type { FieldDef, Values } from "@/modules/types";

const defaultOf = (f: FieldDef) =>
  typeof f.default === "function" ? (f.default as () => unknown)() : f.default;

export function initialValues(fields: FieldDef[]): Values {
  const v: Values = {};
  for (const f of fields)
    v[f.key] = defaultOf(f) ?? (f.type === "bool" ? false : "");
  return v;
}

export function rowToValues(fields: FieldDef[], row: Values): Values {
  const v: Values = {};
  for (const f of fields)
    v[f.key] = row[f.key] ?? (f.type === "bool" ? false : "");
  return v;
}

/** Validates and converts form strings into the exact shape Supabase expects. */
export function valuesToPayload(fields: FieldDef[], values: Values): Values {
  const out: Values = {};
  for (const f of fields) {
    if (f.showIf && !f.showIf(values)) {
      out[f.key] = null;
      continue;
    } // hidden fields are cleared
    let v = values[f.key];
    if (f.type === "bool") {
      out[f.key] = !!v;
      continue;
    }
    if (typeof v === "string") v = v.trim();
    if (v === "" || v == null) {
      if (f.required) throw new Error(`${f.label} is required`);
      out[f.key] = null;
      continue;
    }
    if (f.type === "number") {
      const n = Number(String(v).replace(/,/g, ""));
      if (!Number.isFinite(n)) throw new Error(`${f.label} must be a number`);
      v = n;
    }
    if (f.type === "date" && !/^\d{4}-\d{2}-\d{2}$/.test(v))
      throw new Error(`${f.label} must be YYYY-MM-DD`);
    out[f.key] = v;
  }
  return out;
}
