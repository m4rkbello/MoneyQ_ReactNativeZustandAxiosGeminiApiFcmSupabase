import { useBudgets } from "@/stores";
import type { Budget, BudgetInput } from "@/types/database";
import { formatMoney } from "@/utils/format";
import { defineModule } from "../modules/helper";

export const budgetsModule = defineModule<Budget, BudgetInput>({
  table: "budgets",
  title: "Budgets",
  singular: "Budget",
  useStore: useBudgets,
  search: "client",
  searchPlaceholder: "Search by category",
  searchText: (r, labelOf) => labelOf("categories", r.category_id),
  fields: [
    {
      key: "category_id",
      label: "Category",
      type: "ref",
      table: "categories",
      labelColumn: "name",
      required: true,
    },
    {
      key: "monthly_limit",
      label: "Monthly limit",
      type: "number",
      required: true,
    },
  ],
  rowTitle: (r) => formatMoney(r.monthly_limit),
  rowSubtitle: (r, labelOf) => labelOf("categories", r.category_id),
  validate: (p) =>
    p.monthly_limit <= 0 ? "Limit must be greater than 0" : null,
});
