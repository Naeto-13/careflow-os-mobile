import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, borderRadius, spacing, fontSize } from '../theme';

const urgencyConfig: Record<string, { label: string; color: string; bg: string }> = {
  emergency: { label: 'EMERGENCY', color: '#FFF', bg: colors.emergency },
  high: { label: 'HIGH', color: '#FFF', bg: colors.high },
  moderate: { label: 'MODERATE', color: '#FFF', bg: colors.moderate },
  low: { label: 'LOW', color: '#FFF', bg: colors.low },
  self_care: { label: 'SELF-CARE', color: '#FFF', bg: colors.selfCare },
};

interface UrgencyBadgeProps {
  level: string;
  score?: number;
}

export function UrgencyBadge({ level, score }: UrgencyBadgeProps) {
  const config = urgencyConfig[level] || urgencyConfig.low;

  return (
    <View style={[styles.badge, { backgroundColor: config.bg }]}>
      <Text style={[styles.label, { color: config.color }]}>{config.label}</Text>
      {score !== undefined && (
        <Text style={[styles.score, { color: config.color }]}>{score}/10</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: borderRadius.full,
    gap: spacing.sm,
  },
  label: {
    fontSize: fontSize.md,
    fontWeight: '700',
    letterSpacing: 1,
  },
  score: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    opacity: 0.9,
  },
});
