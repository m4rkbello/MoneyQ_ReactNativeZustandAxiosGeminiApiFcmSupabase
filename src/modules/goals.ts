import { useGoals } from "@/stores";
import type { Goal, GoalInput } from "@/types/database";
import { formatMoney } from "@/utils/format";
import { defineModule } from "../modules/helper";

export const goalsModule = defineModule<Goal, GoalInput>({
  table: "goals",
  title: "Goals",
  singular: "Goal",
  useStore: useGoals,
  search: "server",
  searchPlaceholder: "Search goals",
  fields: [
    { key: "name", label: "Name", type: "text", required: true },
    { key: "target", label: "Target amount", type: "number", required: true },
    { key: "due_on", label: "Due date", type: "date" },
  ],
  rowTitle: (r) => r.name,
  rowSubtitle: (r) => (r.due_on ? `Due ${r.due_on}` : "No due date"),
  rowRight: (r) => ({ text: formatMoney(r.target), tone: "neutral" }),
});
