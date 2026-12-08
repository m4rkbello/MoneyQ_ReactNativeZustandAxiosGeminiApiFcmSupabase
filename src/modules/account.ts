import { useAccounts } from "@/stores";
import type { Account, AccountInput } from "@/types/database";
import { cap, formatMoney } from "@/utils/format";
import { defineModule, opts } from "../modules/helper";

export const accountsModule = defineModule<Account, AccountInput>({
  table: "accounts",
  title: "Accounts",
  singular: "Account",
  useStore: useAccounts,
  search: "server",
  searchPlaceholder: "Search accounts",
  fields: [
    { key: "name", label: "Name", type: "text", required: true },
    {
      key: "type",
      label: "Type",
      type: "select",
      options: opts("cash", "bank", "ewallet", "credit"),
      default: "cash",
      required: true,
    },
    {
      key: "opening_balance",
      label: "Opening balance",
      type: "number",
      default: "0",
      required: true,
    },
  ],
  rowTitle: (r) => r.name,
  rowSubtitle: (r) => cap(r.type),
  rowRight: (r) => ({ text: formatMoney(r.opening_balance), tone: "neutral" }),
});
