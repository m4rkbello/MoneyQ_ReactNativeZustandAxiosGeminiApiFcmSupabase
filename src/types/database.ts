type Base = { id: string; user_id: string; created_at: string };
type In<T> = Omit<T, "id" | "user_id" | "created_at">;

export type Profile = {
  id: string;
  full_name: string | null;
  currency: string;
  created_at: string;
};
export type ProfileInput = Partial<Pick<Profile, "full_name" | "currency">>;

export type Account = Base & {
  name: string;
  type: "cash" | "bank" | "ewallet" | "credit";
  opening_balance: number;
};
export type AccountInput = In<Account>;

export type Category = {
  id: string;
  user_id: string;
  name: string;
  kind: "income" | "expense";
  created_at?: string;
};
export type CategoryInput = Pick<Category, "name" | "kind">;

export type Transaction = Base & {
  account_id: string;
  to_account_id: string | null;
  category_id: string | null;
  type: "income" | "expense" | "transfer";
  amount: number;
  note: string | null;
  occurred_on: string;
};
export type TransactionInput = In<Transaction>;

export type Budget = {
  id: string;
  user_id: string;
  category_id: string;
  monthly_limit: number;
  created_at?: string;
};
export type BudgetInput = Pick<Budget, "category_id" | "monthly_limit">;

export type Recurring = {
  id: string;
  user_id: string;
  account_id: string;
  category_id: string | null;
  type: "income" | "expense";
  amount: number;
  note: string | null;
  every: string;
  next_run: string;
  active: boolean;
  created_at?: string;
};
export type RecurringInput = Omit<Recurring, "id" | "user_id" | "created_at">;

export type Goal = {
  id: string;
  user_id: string;
  name: string;
  target: number;
  due_on: string | null;
  created_at?: string;
};
export type GoalInput = Pick<Goal, "name" | "target" | "due_on">;

export type GoalContribution = Base & { goal_id: string; amount: number };
export type GoalContributionInput = Pick<
  GoalContribution,
  "goal_id" | "amount"
>;

export type Debt = {
  id: string;
  user_id: string;
  person: string;
  direction: "i_owe" | "owed_to_me";
  principal: number;
  due_on: string | null;
  created_at?: string;
};
export type DebtInput = Pick<
  Debt,
  "person" | "direction" | "principal" | "due_on"
>;

export type DebtPayment = {
  id: string;
  user_id: string;
  debt_id: string;
  amount: number;
  paid_on: string;
  created_at?: string;
};
export type DebtPaymentInput = Pick<
  DebtPayment,
  "debt_id" | "amount" | "paid_on"
>;

export type AiInsight = Base & {
  kind: string;
  title: string;
  summary: string;
  data: unknown;
  model: string | null;
};
export type AiInsightInput = never;

export type ChatMessage = Base & {
  role: "user" | "assistant";
  content: string;
};
export type ChatMessageInput = Pick<ChatMessage, "role" | "content">;

export type PushToken = { token: string; user_id: string; created_at?: string };
export type PushTokenInput = Pick<PushToken, "token">;
