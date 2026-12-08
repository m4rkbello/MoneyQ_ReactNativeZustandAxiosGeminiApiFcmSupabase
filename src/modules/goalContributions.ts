import { useGoalContributions } from "@/stores";
import type { GoalContribution, GoalContributionInput } from "@/types/database";
import { formatMoney } from "@/utils/format";
import { defineModule } from "../modules/helper";

export const goalContributionsModule = defineModule<
  GoalContribution,
  GoalContributionInput
>({
  table: "goal_contributions",
  title: "Goal contributions",
  singular: "Contribution",
  useStore: useGoalContributions,
  search: "client",
  searchPlaceholder: "Search by goal",
  searchText: (r, labelOf) => labelOf("goals", r.goal_id),
  fields: [
    {
      key: "goal_id",
      label: "Goal",
      type: "ref",
      table: "goals",
      labelColumn: "name",
      required: true,
    },
    { key: "amount", label: "Amount", type: "number", required: true },
  ],
  rowTitle: (r) => formatMoney(r.amount),
  rowSubtitle: (r, labelOf) =>
    `${labelOf("goals", r.goal_id)} · ${r.created_at.slice(0, 10)}`,
  rowRight: (r) => ({
    text: r.amount < 0 ? "Withdrawal" : "Saved",
    tone: r.amount < 0 ? "negative" : "positive",
  }),
});
