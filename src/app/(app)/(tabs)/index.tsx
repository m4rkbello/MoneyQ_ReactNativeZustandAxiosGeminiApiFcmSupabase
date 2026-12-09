import { useEffect, useState } from "react";
import { Pressable, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { BottomTabInset, Spacing } from "@/constants/theme";
import { supabase } from "@/lib/supabase";
import { useAccounts, useTransactions } from "@/stores";
import { formatMoney } from "@/utils/format";

type Balance = { id: string; name: string; balance: number };

export default function Dashboard() {
  const tx = useTransactions((s) => s.items);
  const accountItems = useAccounts((s) => s.items);
  const [balances, setBalances] = useState<Balance[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    void useTransactions.getState().fetch("silent");
    void useAccounts.getState().fetch("silent");
  }, []);

  // balances come from a view, so reload them when anything changes
  useEffect(() => {
    (async () => {
      const { data, error } = await supabase
        .from("v_account_balances")
        .select("id, name, balance")
        .order("name");
      if (error) setError(error.message);
      else setBalances((data ?? []) as Balance[]);
    })();
  }, [tx, accountItems]);

  return (
    <ThemedView style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView
          contentContainerStyle={{
            padding: Spacing.four,
            gap: Spacing.three,
            paddingBottom: BottomTabInset,
          }}
        >
          <ThemedText type="subtitle">Dashboard</ThemedText>
          {!!error && <ThemedText>{error}</ThemedText>}
          {!balances.length && <ThemedText>No accounts yet.</ThemedText>}
          {balances.map((a) => (
            <ThemedText key={a.id}>
              {a.name}: {formatMoney(a.balance)}
            </ThemedText>
          ))}

          <ThemedText type="smallBold">Recent transactions</ThemedText>
          {tx.slice(0, 10).map((t) => (
            <ThemedText key={t.id} type="small">
              {t.occurred_on} {t.type} {formatMoney(t.amount)}
            </ThemedText>
          ))}

          <Pressable onPress={() => supabase.auth.signOut()}>
            <ThemedText type="linkPrimary">Log out</ThemedText>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}
