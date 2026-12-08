export type Uuid = string;
export type ISODate = string; // 'YYYY-MM-DD'
export type ISODateTime = string;

export interface Profile {
  id: Uuid;
  full_name: string | null;
  currency: string;
  created_at: ISODateTime;
}
export type ProfileInput = Pick<Profile, "full_name" | "currency">;

export type AccountType = "cash" | "bank" | "ewallet" | "credit";
export interface Account {
  id: Uuid;
  user_id: Uuid;
  name: string;
  type: AccountType;
  opening_balance: number;
  created_at: ISODateTime;
}
export type AccountInput = Pick<Account, "name" | "type" | "opening_balance">;

export type CategoryKind = "income" | "expense";
export interface Category {
  id: Uuid;
  user_id: Uuid;
  name: string;
  kind: CategoryKind;
}
export type CategoryInput = Pick<Category, "name" | "kind">;

export type TxType = "income" | "expense" | "transfer";
export interface Transaction {
  id: Uuid;
  user_id: Uuid;
  account_id: Uuid;
  to_account_id: Uuid | null;
  category_id: Uuid | null;
  type: TxType;
  amount: number;
  note: string | null;
  occurred_on: ISODate;
  created_at: ISODateTime;
}
export type TransactionInput = Pick<
  Transaction,
  | "type"
  | "account_id"
  | "to_account_id"
  | "category_id"
  | "amount"
  | "note"
  | "occurred_on"
>;

export interface Budget {
  id: Uuid;
  user_id: Uuid;
  category_id: Uuid;
  monthly_limit: number;
}
export type BudgetInput = Pick<Budget, "category_id" | "monthly_limit">;

export interface PushToken {
  token: string;
  user_id: Uuid;
}
export type PushTokenInput = Pick<PushToken, "token">;

export interface Recurring {
  id: Uuid;
  user_id: Uuid;
  account_id: Uuid;
  category_id: Uuid | null;
  type: "income" | "expense";
  amount: number;
  note: string | null;
  every: string;
  next_run: ISODate;
  active: boolean;
}
export type RecurringInput = Pick<
  Recurring,
  | "account_id"
  | "category_id"
  | "type"
  | "amount"
  | "note"
  | "every"
  | "next_run"
  | "active"
>;

export interface Goal {
  id: Uuid;
  user_id: Uuid;
  name: string;
  target: number;
  due_on: ISODate | null;
}
export type GoalInput = Pick<Goal, "name" | "target" | "due_on">;

export interface GoalContribution {
  id: Uuid;
  user_id: Uuid;
  goal_id: Uuid;
  amount: number;
  created_at: ISODateTime;
}
export type GoalContributionInput = Pick<
  GoalContribution,
  "goal_id" | "amount"
>;

export interface Debt {
  id: Uuid;
  user_id: Uuid;
  person: string;
  direction: "i_owe" | "owed_to_me";
  principal: number;
  due_on: ISODate | null;
}
export type DebtInput = Pick<
  Debt,
  "person" | "direction" | "principal" | "due_on"
>;

export interface DebtPayment {
  id: Uuid;
  user_id: Uuid;
  debt_id: Uuid;
  amount: number;
  paid_on: ISODate;
}
export type DebtPaymentInput = Pick<
  DebtPayment,
  "debt_id" | "amount" | "paid_on"
>;

export interface AiInsight {
  id: Uuid;
  user_id: Uuid;
  kind: string;
  title: string;
  summary: string;
  data: unknown;
  model: string | null;
  created_at: ISODateTime;
}
export type AiInsightInput = never; // written by your backend, read/delete only in the app

export interface ChatMessage {
  id: Uuid;
  user_id: Uuid;
  role: "user" | "assistant";
  content: string;
  created_at: ISODateTime;
}
export type ChatMessageInput = Pick<ChatMessage, "role" | "content">;
