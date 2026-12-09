import * as Linking from "expo-linking";
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { useColorScheme } from "react-native";

import { AnimatedSplashOverlay } from "@/components/animated-icon";
import { createSessionFromUrl } from "@/lib/auth-link";
import { supabase } from "@/lib/supabase";
import {
  resetAllStores,
  useAccounts,
  useInsights,
  useTransactions,
} from "@/stores";
import { useAuth } from "@/stores/auth";

useEffect(() => {
  supabase.auth.getSession().then(({ data }) => {
    useAuth.setState((s) =>
      s.ready ? s : { session: data.session, ready: true },
    );
  });

  const { data } = supabase.auth.onAuthStateChange((event, session) => {
    useAuth.setState({ session, ready: true });
    if (event === "SIGNED_OUT") {
      resetAllStores();
      useAuth.setState({ recovering: false });
    }
  });
  return () => data.subscription.unsubscribe();
}, []);

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const scheme = useColorScheme();
  const { session, ready, recovering } = useAuth();
  const signedIn = !!session && !recovering;

  // Handle the email confirmation link (native)
  const url = Linking.useLinkingURL();
  useEffect(() => {
    if (url) createSessionFromUrl(url);
  }, [url]);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      useAuth.setState({ session, ready: true });
      if (event === "SIGNED_OUT") {
        useTransactions.getState().set([]);
        useAccounts.getState().set([]);
        useInsights.getState().set([]);
      }
    });
    return () => data.subscription.unsubscribe();
  }, []);

  if (!ready) return null;

  return (
    <ThemeProvider value={scheme === "dark" ? DarkTheme : DefaultTheme}>
      <AnimatedSplashOverlay />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Protected guard={signedIn}>
          <Stack.Screen name="(tabs)" />
        </Stack.Protected>
        <Stack.Protected guard={!signedIn}>
          <Stack.Screen name="(auth)" />
        </Stack.Protected>
      </Stack>
    </ThemeProvider>
  );
}
