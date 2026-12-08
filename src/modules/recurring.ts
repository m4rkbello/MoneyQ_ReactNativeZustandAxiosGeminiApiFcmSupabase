import { useRecurring } from "@/stores";
import type { Recurring, RecurringInput } from "@/types/database";
import { formatMoney, todayLocal } from "@/utils/format";
import { defineModule, opts } from "../modules/helper";

export const recurringModule = defineModule<Recurring, RecurringInput>({
  table: "recurring_transactions",
  title: "Recurring",
  singular: "Recurring item",
  useStore: useRecurring,
  search: "server",
  searchPlaceholder: "Search notes",
  fields: [
    {
      key: "type",
      label: "Type",
      type: "select",
      options: opts("income", "expense"),
      default: "expense",
      required: true,
    },
    {
      key: "account_id",
      label: "Account",
      type: "ref",
      table: "accounts",
      labelColumn: "name",
      required: true,
    },
    {
      key: "category_id",
      label: "Category",
      type: "ref",
      table: "categories",
      labelColumn: "name",
    },
    { key: "amount", label: "Amount", type: "number", required: true },
    { key: "note", label: "Note", type: "text" },
    {
      key: "every",
      label: "Repeats every",
      type: "text",
      required: true,
      default: "1 month",
      placeholder: "e.g. 1 month, 1 week, 14 days",
    },
    {
      key: "next_run",
      label: "Next run",
      type: "date",
      required: true,
      default: todayLocal,
    },
    { key: "active", label: "Active", type: "bool", default: true },
  ],
  rowTitle: (r) => r.note || `Every ${r.every}`,
  rowSubtitle: (r, labelOf) =>
    `Next ${r.next_run} · ${labelOf("accounts", r.account_id)}${r.active ? "" : " · paused"}`,
  rowRight: (r) => ({
    text: `${r.type === "expense" ? "−" : "+"}${formatMoney(r.amount)}`,
    tone: r.type === "expense" ? "negative" : "positive",
  }),
});
