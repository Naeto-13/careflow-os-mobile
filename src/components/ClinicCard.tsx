import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking } from 'react-native';
import { Clinic } from '../types';
import { Card } from './Card';
import { colors, spacing, fontSize, borderRadius } from '../theme';

interface ClinicCardProps {
  clinic: Clinic;
}

export function ClinicCard({ clinic }: ClinicCardProps) {
  const handleCall = () => {
    if (clinic.phone) {
      Linking.openURL(`tel:${clinic.phone}`);
    }
  };

  return (
    <Card style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.name} numberOfLines={1}>{clinic.name}</Text>
        <View style={styles.ratingBadge}>
          <Text style={styles.ratingText}>★ {parseFloat(clinic.rating).toFixed(1)}</Text>
        </View>
      </View>

      <Text style={styles.address} numberOfLines={2}>
        {clinic.address}, {clinic.city}, {clinic.state}
      </Text>

      <View style={styles.specialties}>
        {clinic.specialties.slice(0, 3).map((spec) => (
          <View key={spec} style={styles.specialtyTag}>
            <Text style={styles.specialtyText}>{spec}</Text>
          </View>
        ))}
        {clinic.specialties.length > 3 && (
          <Text style={styles.moreText}>+{clinic.specialties.length - 3} more</Text>
        )}
      </View>

      {clinic.phone && (
        <TouchableOpacity style={styles.callButton} onPress={handleCall}>
          <Text style={styles.callText}>📞 {clinic.phone}</Text>
        </TouchableOpacity>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  name: {
    fontSize: fontSize.lg,
    fontWeight: '700',
    color: colors.text,
    flex: 1,
    marginRight: spacing.sm,
  },
  ratingBadge: {
    backgroundColor: colors.warning,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  ratingText: {
    fontSize: fontSize.sm,
    fontWeight: '700',
    color: '#FFF',
  },
  address: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.md,
    lineHeight: 20,
  },
  specialties: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
    marginBottom: spacing.md,
  },
  specialtyTag: {
    backgroundColor: colors.primaryLight,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
  },
  specialtyText: {
    fontSize: fontSize.xs,
    color: colors.primary,
    fontWeight: '500',
  },
  moreText: {
    fontSize: fontSize.xs,
    color: colors.textLight,
    alignSelf: 'center',
  },
  callButton: {
    alignSelf: 'flex-start',
  },
  callText: {
    fontSize: fontSize.sm,
    color: colors.primary,
    fontWeight: '500',
  },
});
