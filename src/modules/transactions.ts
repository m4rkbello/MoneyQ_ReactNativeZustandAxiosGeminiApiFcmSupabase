import { useTransactions } from "@/stores";
import type { Transaction, TransactionInput } from "@/types/database";
import { cap, formatMoney, todayLocal } from "@/utils/format";
import { defineModule, opts } from "../modules/helper";

export const transactionsModule = defineModule<Transaction, TransactionInput>({
  table: "transactions",
  title: "Transactions",
  singular: "Transaction",
  useStore: useTransactions,
  search: "server",
  searchPlaceholder: "Search notes or type",
  fields: [
    {
      key: "type",
      label: "Type",
      type: "select",
      options: opts("income", "expense", "transfer"),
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
      key: "to_account_id",
      label: "To account",
      type: "ref",
      table: "accounts",
      labelColumn: "name",
      required: true,
      showIf: (v) => v.type === "transfer",
    },
    {
      key: "category_id",
      label: "Category",
      type: "ref",
      table: "categories",
      labelColumn: "name",
      showIf: (v) => v.type !== "transfer",
    },
    { key: "amount", label: "Amount", type: "number", required: true },
    { key: "note", label: "Note", type: "text" },
    {
      key: "occurred_on",
      label: "Date",
      type: "date",
      required: true,
      default: todayLocal,
    },
  ],
  rowTitle: (r) => r.note || cap(r.type),
  rowSubtitle: (r, labelOf) =>
    `${r.occurred_on} · ${labelOf("accounts", r.account_id)}${r.to_account_id ? ` → ${labelOf("accounts", r.to_account_id)}` : ""}`,
  rowRight: (r) => ({
    text: `${r.type === "expense" ? "−" : r.type === "income" ? "+" : ""}${formatMoney(r.amount)}`,
    tone:
      r.type === "expense"
        ? "negative"
        : r.type === "income"
          ? "positive"
          : "neutral",
  }),
  validate: (p) => {
    if (p.amount <= 0) return "Amount must be greater than 0";
    if (p.type === "transfer" && p.account_id === p.to_account_id)
      return "Pick two different accounts";
    return null;
  },
});
