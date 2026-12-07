import { useEffect, useState } from 'react';
import { Pressable, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, Spacing } from '@/constants/theme';
import { supabase } from '@/lib/supabase';
import { getAccounts, getTransactions } from '@/services';
import { useAccounts, useTransactions } from '@/stores';
import { peso } from '@/utils/money';

export default function Dashboard() {
  const tx = useTransactions((s) => s.items);
  const accountChanges = useAccounts((s) => s.items);
  const [accounts, setAccounts] = useState<any[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    getTransactions().then((d) => useTransactions.getState().set(d ?? [])).catch((e) => setError(e.message));
  }, []);

  // balances come from a view, so reload them when anything changes
  useEffect(() => {
    getAccounts().then((d) => setAccounts(d ?? [])).catch((e) => setError(e.message));
  }, [tx, accountChanges]);

  return (
    <ThemedView style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ padding: Spacing.four, gap: Spacing.three, paddingBottom: BottomTabInset }}>
          <ThemedText type="subtitle">Dashboard</ThemedText>
          {!!error && <ThemedText>{error}</ThemedText>}
          {!accounts.length && <ThemedText>No accounts yet.</ThemedText>}
          {accounts.map((a) => <ThemedText key={a.id}>{a.name}: {peso(Number(a.balance))}</ThemedText>)}
          <ThemedText type="smallBold">Recent transactions</ThemedText>
          {tx.slice(0, 10).map((t) => (
            <ThemedText key={t.id} type="small">{t.occurred_on}  {t.type}  {peso(Number(t.amount))}</ThemedText>
          ))}
          <Pressable onPress={() => supabase.auth.signOut()}>
            <ThemedText type="linkPrimary">Log out</ThemedText>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}
