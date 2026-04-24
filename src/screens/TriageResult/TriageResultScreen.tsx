import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Button, Card, UrgencyBadge } from '../../components';
import { useTriage } from '../../context/TriageContext';
import { colors, spacing, fontSize, borderRadius } from '../../theme';

type Props = {
  navigation: NativeStackNavigationProp<Record<string, undefined>>;
};

export function TriageResultScreen({ navigation }: Props) {
  const { result, clearResult } = useTriage();

  if (!result) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.empty}>
          <Text style={styles.emptyText}>No triage result available.</Text>
          <Button title="Go Back" onPress={() => navigation.goBack()} variant="outline" />
        </View>
      </SafeAreaView>
    );
  }

  const handleNewAssessment = () => {
    clearResult();
    navigation.goBack();
  };

  const handleFindClinic = () => {
    navigation.navigate('ClinicFinder' as never);
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.badgeContainer}>
          <UrgencyBadge level={result.urgencyLevel} score={result.urgencyScore} />
        </View>

        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>Recommendation</Text>
          <Text style={styles.recommendation}>{result.recommendation}</Text>
        </Card>

        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>Possible Conditions</Text>
          {result.possibleConditions.map((condition, index) => (
            <View key={index} style={styles.conditionRow}>
              <View style={styles.bullet} />
              <Text style={styles.conditionText}>{condition}</Text>
            </View>
          ))}
        </Card>

        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>Suggested Specialty</Text>
          <View style={styles.specialtyBadge}>
            <Text style={styles.specialtyText}>{result.suggestedSpecialty}</Text>
          </View>
        </Card>

        <View style={styles.actions}>
          <Button title="Find a Clinic" onPress={handleFindClinic} />
          <Button title="New Assessment" onPress={handleNewAssessment} variant="outline" />
        </View>

        <Text style={styles.disclaimer}>{result.disclaimer}</Text>

        <Text style={styles.timestamp}>
          Analyzed at {new Date(result.analyzedAt).toLocaleString()}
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
  content: {
    padding: spacing.lg,
  },
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.lg,
    gap: spacing.lg,
  },
  emptyText: {
    fontSize: fontSize.md,
    color: colors.textSecondary,
  },
  badgeContainer: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  section: {
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontSize: fontSize.sm,
    fontWeight: '700',
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: spacing.sm,
  },
  recommendation: {
    fontSize: fontSize.md,
    color: colors.text,
    lineHeight: 24,
  },
  conditionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  bullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.primary,
    marginRight: spacing.sm,
  },
  conditionText: {
    fontSize: fontSize.md,
    color: colors.text,
    flex: 1,
  },
  specialtyBadge: {
    backgroundColor: colors.primaryLight,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    alignSelf: 'flex-start',
  },
  specialtyText: {
    fontSize: fontSize.md,
    color: colors.primary,
    fontWeight: '600',
  },
  actions: {
    gap: spacing.md,
    marginTop: spacing.md,
    marginBottom: spacing.lg,
  },
  disclaimer: {
    fontSize: fontSize.xs,
    color: colors.textLight,
    lineHeight: 18,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  timestamp: {
    fontSize: fontSize.xs,
    color: colors.textLight,
    textAlign: 'center',
  },
});
