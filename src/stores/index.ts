import * as S from "@/services";
import type * as T from "@/types/database";
import { createCrudStore } from "./createCrudStore";

export const useProfiles = createCrudStore<T.Profile, T.ProfileInput>(
  S.profilesService,
);
export const useAccounts = createCrudStore<T.Account, T.AccountInput>(
  S.accountsService,
);
export const useCategories = createCrudStore<T.Category, T.CategoryInput>(
  S.categoriesService,
);
export const useTransactions = createCrudStore<
  T.Transaction,
  T.TransactionInput
>(S.transactionsService);
export const useBudgets = createCrudStore<T.Budget, T.BudgetInput>(
  S.budgetsService,
);
export const useRecurring = createCrudStore<T.Recurring, T.RecurringInput>(
  S.recurringService,
);
export const useGoals = createCrudStore<T.Goal, T.GoalInput>(S.goalsService);
export const useGoalContributions = createCrudStore<
  T.GoalContribution,
  T.GoalContributionInput
>(S.goalContributionsService);
export const useDebts = createCrudStore<T.Debt, T.DebtInput>(S.debtsService);
export const useDebtPayments = createCrudStore<
  T.DebtPayment,
  T.DebtPaymentInput
>(S.debtPaymentsService);
export const useAiInsights = createCrudStore<T.AiInsight, T.AiInsightInput>(
  S.aiInsightsService,
);
export const useChatMessages = createCrudStore<
  T.ChatMessage,
  T.ChatMessageInput
>(S.chatMessagesService);
export const usePushTokens = createCrudStore<T.PushToken, T.PushTokenInput>(
  S.pushTokensService,
);

export { resetAllStores } from "./createCrudStore";
export { useLabelOf, useRefs } from "./refs";

