import { accountsModule } from "./account";
import { aiInsightsModule } from "./aiInsights";
import { budgetsModule } from "./budgets";
import { categoriesModule } from "./categories";
import { chatMessagesModule } from "./chatMessages";
import { debtPaymentsModule } from "./debtPayments";
import { debtsModule } from "./debts";
import { goalContributionsModule } from "./goalContributions";
import { goalsModule } from "./goals";
import { profilesModule } from "./profile";
import { pushTokensModule } from "./pushTokens";
import { recurringModule } from "./recurring";
import { transactionsModule } from "./transactions";
import type { CrudModule } from "./types";

export const MODULE_LIST: CrudModule[] = [
  transactionsModule,
  accountsModule,
  categoriesModule,
  budgetsModule,
  recurringModule,
  goalsModule,
  goalContributionsModule,
  debtsModule,
  debtPaymentsModule,
  aiInsightsModule,
  chatMessagesModule,
  profilesModule,
  pushTokensModule,
];

export const MODULES: Record<string, CrudModule> = Object.fromEntries(
  MODULE_LIST.map((m) => [m.table, m]),
);
export const getModule = (table?: string) =>
  table ? MODULES[table] : undefined;
