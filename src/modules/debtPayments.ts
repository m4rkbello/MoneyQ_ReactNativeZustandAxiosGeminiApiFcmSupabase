import { useDebtPayments } from "@/stores";
import type { DebtPayment, DebtPaymentInput } from "@/types/database";
import { formatMoney, todayLocal } from "@/utils/format";
import { defineModule } from "../modules/helper";

export const debtPaymentsModule = defineModule<DebtPayment, DebtPaymentInput>({
  table: "debt_payments",
  title: "Debt payments",
  singular: "Payment",
  useStore: useDebtPayments,
  search: "client",
  searchPlaceholder: "Search by person",
  searchText: (r, labelOf) => labelOf("debts", r.debt_id),
  fields: [
    {
      key: "debt_id",
      label: "Debt",
      type: "ref",
      table: "debts",
      labelColumn: "person",
      required: true,
    },
    { key: "amount", label: "Amount", type: "number", required: true },
    {
      key: "paid_on",
      label: "Paid on",
      type: "date",
      required: true,
      default: todayLocal,
    },
  ],
  rowTitle: (r) => formatMoney(r.amount),
  rowSubtitle: (r, labelOf) => `${r.paid_on} · ${labelOf("debts", r.debt_id)}`,
  validate: (p) => (p.amount <= 0 ? "Amount must be greater than 0" : null),
});
