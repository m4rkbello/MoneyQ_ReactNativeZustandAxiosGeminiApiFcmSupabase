import { useCallback, useEffect, useState } from "react";
import { RefreshControl, ScrollView, Text, View } from "react-native";

import { useBrand } from "@/hooks/use-brand";
import { supabase } from "@/lib/supabase";
import { useAccounts, useTransactions } from "@/stores";
import { formatMoney, todayLocal } from "@/utils/format";

type Balance = { id: string; name: string; balance: number };
type Summary = { income: number; expense: number };
type BudgetRow = {
  id: string;
  category: string;
  monthly_limit: number;
  spent: number;
};

export default function Dashboard() {
  const c = useBrand();
  const tx = useTransactions((s) => s.items);
  const accountItems = useAccounts((s) => s.items);

  const [balances, setBalances] = useState<Balance[]>([]);
  const [summary, setSummary] = useState<Summary>({ income: 0, expense: 0 });
  const [budgets, setBudgets] = useState<BudgetRow[]>([]);
  const [error, setError] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    const month = todayLocal().slice(0, 7) + "-01";
    const [b, s, bu] = await Promise.all([
      supabase
        .from("v_account_balances")
        .select("id, name, balance")
        .order("name"),
      supabase
        .from("v_monthly_summary")
        .select("income, expense")
        .eq("month", month)
        .maybeSingle(),
      supabase
        .from("v_budget_status")
        .select("id, category, monthly_limit, spent"),
    ]);
    const err = b.error || s.error || bu.error;
    setError(err ? err.message : "");
    setBalances(
      ((b.data ?? []) as any[]).map((r) => ({
        ...r,
        balance: Number(r.balance),
      })),
    );
    setSummary({
      income: Number(s.data?.income ?? 0),
      expense: Number(s.data?.expense ?? 0),
    });
    setBudgets(
      ((bu.data ?? []) as any[]).map((r) => ({
        ...r,
        monthly_limit: Number(r.monthly_limit),
        spent: Number(r.spent),
      })),
    );
  }, []);

  useEffect(() => {
    void useTransactions.getState().fetch("silent");
    void useAccounts.getState().fetch("silent");
  }, []);

  // views don't push realtime events, so reload when the underlying data changes
  useEffect(() => {
    void load();
  }, [tx, accountItems, load]);

  const onRefresh = async () => {
    setRefreshing(true);
    await Promise.all([
      useTransactions.getState().fetch("silent"),
      useAccounts.getState().fetch("silent"),
      load(),
    ]);
    setRefreshing(false);
  };

  const total = balances.reduce((a, b) => a + b.balance, 0);

  const Card = ({ children }: { children: React.ReactNode }) => (
    <View
      style={{
        backgroundColor: c.card,
        borderColor: c.border,
        borderWidth: 1,
        borderRadius: 16,
        padding: 16,
        gap: 10,
      }}
    >
      {children}
    </View>
  );

  const Title = ({ children }: { children: string }) => (
    <Text style={{ color: c.text, fontSize: 16, fontWeight: "700" }}>
      {children}
    </Text>
  );

  return (
    <ScrollView
      contentContainerStyle={{ padding: 16, gap: 14 }}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          tintColor={c.focus}
        />
      }
    >
      {!!error && <Text style={{ color: c.error }}>{error}</Text>}

      {/* total */}
      <View
        style={{ backgroundColor: c.button, borderRadius: 18, padding: 20 }}
      >
        <Text style={{ color: c.buttonText, opacity: 0.8 }}>Total balance</Text>
        <Text style={{ color: c.buttonText, fontSize: 32, fontWeight: "800" }}>
          {formatMoney(total)}
        </Text>
      </View>

      {/* this month */}
      <View style={{ flexDirection: "row", gap: 12 }}>
        <View style={{ flex: 1 }}>
          <Card>
            <Text style={{ color: c.placeholder }}>Income (this month)</Text>
            <Text style={{ color: c.link, fontSize: 18, fontWeight: "700" }}>
              {formatMoney(summary.income)}
            </Text>
          </Card>
        </View>
        <View style={{ flex: 1 }}>
          <Card>
            <Text style={{ color: c.placeholder }}>Expenses (this month)</Text>
            <Text style={{ color: c.error, fontSize: 18, fontWeight: "700" }}>
              {formatMoney(summary.expense)}
            </Text>
          </Card>
        </View>
      </View>

      {/* accounts */}
      <Card>
        <Title>Accounts</Title>
        {!balances.length && (
          <Text style={{ color: c.placeholder }}>No accounts yet.</Text>
        )}
        {balances.map((a) => (
          <View
            key={a.id}
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <Text style={{ color: c.text }}>{a.name}</Text>
            <Text style={{ color: c.text, fontWeight: "600" }}>
              {formatMoney(a.balance)}
            </Text>
          </View>
        ))}
      </Card>

      {/* budgets */}
      {!!budgets.length && (
        <Card>
          <Title>Budgets</Title>
          {budgets.map((b) => {
            const pct = Math.min(b.spent / b.monthly_limit, 1);
            const over = b.spent > b.monthly_limit;
            return (
              <View key={b.id} style={{ gap: 4 }}>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                  }}
                >
                  <Text style={{ color: c.text }}>{b.category}</Text>
                  <Text style={{ color: over ? c.error : c.placeholder }}>
                    {formatMoney(b.spent)} / {formatMoney(b.monthly_limit)}
                  </Text>
                </View>
                <View
                  style={{
                    height: 8,
                    borderRadius: 4,
                    backgroundColor: c.background,
                  }}
                >
                  <View
                    style={{
                      height: 8,
                      borderRadius: 4,
                      width: `${pct * 100}%`,
                      backgroundColor: over ? c.error : c.focus,
                    }}
                  />
                </View>
              </View>
            );
          })}
        </Card>
      )}

      {/* recent */}
      <Card>
        <Title>Recent transactions</Title>
        {!tx.length && (
          <Text style={{ color: c.placeholder }}>No transactions yet.</Text>
        )}
        {tx.slice(0, 8).map((t) => (
          <View
            key={t.id}
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <View style={{ flex: 1 }}>
              <Text style={{ color: c.text }} numberOfLines={1}>
                {t.note || t.type}
              </Text>
              <Text style={{ color: c.placeholder, fontSize: 12 }}>
                {t.occurred_on}
              </Text>
            </View>
            <Text
              style={{
                fontWeight: "700",
                color:
                  t.type === "expense"
                    ? c.error
                    : t.type === "income"
                      ? c.link
                      : c.text,
              }}
            >
              {t.type === "expense" ? "−" : t.type === "income" ? "+" : ""}
              {formatMoney(t.amount)}
            </Text>
          </View>
        ))}
      </Card>
    </ScrollView>
  );
}
