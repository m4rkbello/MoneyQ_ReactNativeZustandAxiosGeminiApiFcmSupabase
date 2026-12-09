import { Link } from "expo-router";
import { useState } from "react";

import { Field, Screen, Submit } from "@/components/auth/form";
import { ThemedText } from "@/components/themed-text";
import { supabase } from "@/lib/supabase";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  return (
    <Screen title="Register">
      <Field
        placeholder="Email"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />
      <Field
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />
      {!!message && <ThemedText type="small">{message}</ThemedText>}
      <Submit
        label="Create account"
        onPress={async () => {
          const { data, error } = await supabase.auth.signUp({
            email: email.trim(),
            password,
          });
          if (error) throw error;
          if (!data.session)
            setMessage("Check your email to confirm, then log in.");
        }}
      />
      <Link href="/login">
        <ThemedText type="linkPrimary">Back to log in</ThemedText>
      </Link>
    </Screen>
  );
}
