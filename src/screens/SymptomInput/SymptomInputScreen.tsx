import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Button, Input, Card } from '../../components';
import { useTriage } from '../../context/TriageContext';
import { colors, spacing, fontSize, borderRadius } from '../../theme';

type Props = {
  navigation: NativeStackNavigationProp<Record<string, undefined>>;
};

const QUICK_SYMPTOMS = [
  'Headache',
  'Fever',
  'Cough',
  'Sore throat',
  'Fatigue',
  'Nausea',
  'Chest pain',
  'Dizziness',
];

export function SymptomInputScreen({ navigation }: Props) {
  const { analyzeSymptoms, isAnalyzing } = useTriage();
  const [symptoms, setSymptoms] = useState('');

  const addQuickSymptom = (symptom: string) => {
    setSymptoms((prev) => {
      if (prev.toLowerCase().includes(symptom.toLowerCase())) return prev;
      return prev ? `${prev}, ${symptom.toLowerCase()}` : symptom.toLowerCase();
    });
  };

  const handleSubmit = async () => {
    if (!symptoms.trim()) {
      Alert.alert('Required', 'Please describe your symptoms.');
      return;
    }
    try {
      await analyzeSymptoms(symptoms.trim());
      navigation.navigate('TriageResult');
    } catch {
      Alert.alert('Error', 'Could not analyze symptoms. Please try again.');
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.heading}>How are you feeling?</Text>
        <Text style={styles.subtext}>
          Describe your symptoms in detail for a more accurate assessment.
        </Text>

        <Input
          placeholder="e.g., I've had a persistent headache for 2 days with mild fever..."
          value={symptoms}
          onChangeText={setSymptoms}
          multiline
          numberOfLines={5}
          style={styles.textArea}
          textAlignVertical="top"
        />

        <Text style={styles.quickLabel}>Quick add:</Text>
        <View style={styles.quickSymptoms}>
          {QUICK_SYMPTOMS.map((symptom) => (
            <Card key={symptom} style={styles.chip}>
              <Text
                style={styles.chipText}
                onPress={() => addQuickSymptom(symptom)}
              >
                {symptom}
              </Text>
            </Card>
          ))}
        </View>

        <Button
          title="Analyze Symptoms"
          onPress={handleSubmit}
          loading={isAnalyzing}
          disabled={!symptoms.trim()}
          style={styles.submitButton}
        />

        <Text style={styles.disclaimer}>
          This is not a medical diagnosis. Always consult a healthcare professional.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: spacing.lg,
  },
  heading: {
    fontSize: fontSize.xxl,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  subtext: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.lg,
    lineHeight: 20,
  },
  textArea: {
    minHeight: 120,
    paddingTop: spacing.md,
  },
  quickLabel: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  quickSymptoms: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  chip: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.full,
  },
  chipText: {
    fontSize: fontSize.sm,
    color: colors.primary,
    fontWeight: '500',
  },
  submitButton: {
    marginTop: spacing.sm,
  },
  disclaimer: {
    fontSize: fontSize.xs,
    color: colors.textLight,
    textAlign: 'center',
    marginTop: spacing.lg,
    lineHeight: 18,
  },
});
