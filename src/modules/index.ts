import { accountsModule } from "../modules/account";
import { aiInsightsModule } from "../modules/aiInsights";
import { budgetsModule } from "../modules/budgets";
import { categoriesModule } from "../modules/categories";
import { chatMessagesModule } from "../modules/chatMessages";
import { debtPaymentsModule } from "../modules/debtPayments";
import { debtsModule } from "../modules/debts";
import { goalContributionsModule } from "../modules/goalContributions";
import { goalsModule } from "../modules/goals";
import { profilesModule } from "../modules/profile";
import { pushTokensModule } from "../modules/pushTokens";
import { recurringModule } from "../modules/recurring";
import { transactionsModule } from "../modules/transactions";
import type { CrudModule } from "../modules/type";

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
