import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Alert,
  TextInput as RNTextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, Input } from '../../components';
import { useAuth } from '../../context/AuthContext';
import { colors, spacing, fontSize } from '../../theme';

export function LoginScreen() {
  const { requestOtp, verifyOtp } = useAuth();
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [loading, setLoading] = useState(false);
  const otpRef = useRef<RNTextInput>(null);

  const handleRequestOtp = async () => {
    if (!phone.startsWith('+') || phone.length < 10) {
      Alert.alert('Invalid Phone', 'Enter phone in E.164 format (e.g., +2348012345678)');
      return;
    }
    setLoading(true);
    try {
      await requestOtp(phone);
      setStep('otp');
      setTimeout(() => otpRef.current?.focus(), 300);
    } catch {
      Alert.alert('Error', 'Failed to send OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (otp.length !== 6) {
      Alert.alert('Invalid OTP', 'Enter the 6-digit code sent to your phone.');
      return;
    }
    setLoading(true);
    try {
      await verifyOtp(phone, otp);
    } catch {
      Alert.alert('Error', 'Invalid or expired OTP. Please try again.');
      setOtp('');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.content}
      >
        <View style={styles.header}>
          <Text style={styles.logo}>🏥</Text>
          <Text style={styles.title}>CareFlow OS</Text>
          <Text style={styles.subtitle}>Your health, simplified</Text>
        </View>

        <View style={styles.form}>
          {step === 'phone' ? (
            <>
              <Input
                label="Phone Number"
                placeholder="+2348012345678"
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
                autoComplete="tel"
              />
              <Button
                title="Send OTP"
                onPress={handleRequestOtp}
                loading={loading}
                disabled={!phone}
              />
            </>
          ) : (
            <>
              <Text style={styles.otpInfo}>
                Enter the 6-digit code sent to {phone}
              </Text>
              <Input
                ref={otpRef}
                label="Verification Code"
                placeholder="000000"
                value={otp}
                onChangeText={(text) => setOtp(text.replace(/[^0-9]/g, '').slice(0, 6))}
                keyboardType="number-pad"
                maxLength={6}
              />
              <Button
                title="Verify & Login"
                onPress={handleVerifyOtp}
                loading={loading}
                disabled={otp.length !== 6}
              />
              <Button
                title="Change Number"
                onPress={() => { setStep('phone'); setOtp(''); }}
                variant="outline"
                style={styles.changeButton}
              />
            </>
          )}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing.xxl,
  },
  logo: {
    fontSize: 64,
    marginBottom: spacing.md,
  },
  title: {
    fontSize: fontSize.heading,
    fontWeight: '800',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: fontSize.md,
    color: colors.textSecondary,
  },
  form: {
    gap: spacing.md,
  },
  otpInfo: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  changeButton: {
    marginTop: spacing.sm,
  },
});
