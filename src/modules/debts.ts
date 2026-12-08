import { useDebts } from "@/stores";
import type { Debt, DebtInput } from "@/types/database";
import { formatMoney } from "@/utils/format";
import { defineModule, opts } from "../modules/helper";

export const debtsModule = defineModule<Debt, DebtInput>({
  table: "debts",
  title: "Debts",
  singular: "Debt",
  useStore: useDebts,
  search: "server",
  searchPlaceholder: "Search by person",
  fields: [
    { key: "person", label: "Person", type: "text", required: true },
    {
      key: "direction",
      label: "Direction",
      type: "select",
      options: opts("i_owe", "owed_to_me"),
      default: "i_owe",
      required: true,
    },
    { key: "principal", label: "Amount", type: "number", required: true },
    { key: "due_on", label: "Due date", type: "date" },
  ],
  rowTitle: (r) => r.person,
  rowSubtitle: (r) =>
    `${r.direction === "i_owe" ? "I owe" : "Owed to me"}${r.due_on ? ` · due ${r.due_on}` : ""}`,
  rowRight: (r) => ({
    text: formatMoney(r.principal),
    tone: r.direction === "i_owe" ? "negative" : "positive",
  }),
  validate: (p) => (p.principal <= 0 ? "Amount must be greater than 0" : null),
});
