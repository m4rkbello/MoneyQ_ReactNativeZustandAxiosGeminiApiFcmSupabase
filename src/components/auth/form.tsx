import { type ReactNode, useState } from 'react';
import { KeyboardAvoidingView, Pressable, StyleSheet, TextInput, type TextInputProps } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export function Screen({ title, children }: { title: string; children: ReactNode }) {
  return (
    <ThemedView style={styles.screen}>
      <KeyboardAvoidingView behavior="padding" style={styles.box}>
        <ThemedText type="subtitle">{title}</ThemedText>
        {children}
      </KeyboardAvoidingView>
    </ThemedView>
  );
}

export function Field(props: TextInputProps) {
  const theme = useTheme();
  return (
    <TextInput
      autoCapitalize="none"
      placeholderTextColor={theme.textSecondary}
      style={[styles.input, { color: theme.text, backgroundColor: theme.backgroundElement }]}
      {...props}
    />
  );
}

export function Submit({ label, onPress }: { label: string; onPress: () => Promise<void> }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const run = async () => {
    setBusy(true);
    setError('');
    try { await onPress(); } catch (e: any) { setError(e.message); }
    setBusy(false);
  };
  return (
    <>
      {!!error && <ThemedText type="small">{error}</ThemedText>}
      <Pressable disabled={busy} onPress={run} style={[styles.button, busy && { opacity: 0.5 }]}>
        <ThemedText style={{ color: '#fff' }}>{busy ? 'Please wait…' : label}</ThemedText>
      </Pressable>
    </>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: Spacing.four },
  box: { width: '100%', maxWidth: 400, gap: Spacing.three },
  input: { padding: Spacing.three, borderRadius: Spacing.two, fontSize: 16 },
  button: { backgroundColor: '#0274df', padding: Spacing.three, borderRadius: Spacing.two, alignItems: 'center' },
});
