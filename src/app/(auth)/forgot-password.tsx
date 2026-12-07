import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable } from 'react-native';

import { Field, Screen, Submit } from '@/components/auth/form';
import { ThemedText } from '@/components/themed-text';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/stores/auth';

export default function ForgotPassword() {
  const [step, setStep] = useState<'email' | 'code' | 'password'>('email');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');

  const send = async () => {
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim());
    if (error) throw error;
    setStep('code');
  };

  const save = async () => {
    useAuth.setState({ recovering: true }); // stay here after the code signs us in
    if (step === 'code') {
      const { error } = await supabase.auth.verifyOtp({ email: email.trim(), token: code.trim(), type: 'recovery' });
      if (error) throw error;
      setStep('password');
    }
    const { error } = await supabase.auth.updateUser({ password });
    if (error) throw error;
    useAuth.setState({ recovering: false });
  };

  const cancel = async () => {
    if (useAuth.getState().session) await supabase.auth.signOut();
    useAuth.setState({ recovering: false });
    router.replace('/login');
  };

  return (
    <Screen title="Reset password">
      {step === 'email' && <Field placeholder="Email" keyboardType="email-address" value={email} onChangeText={setEmail} />}
      {step === 'code' && <Field placeholder="Code from email" keyboardType="number-pad" value={code} onChangeText={setCode} />}
      {step !== 'email' && <Field placeholder="New password" secureTextEntry value={password} onChangeText={setPassword} />}
      <Submit label={step === 'email' ? 'Send code' : 'Save password'} onPress={step === 'email' ? send : save} />
      <Pressable onPress={cancel}><ThemedText type="linkPrimary">Cancel</ThemedText></Pressable>
    </Screen>
  );
}
