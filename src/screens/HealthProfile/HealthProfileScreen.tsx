import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, Card } from '../../components';
import { useAuth } from '../../context/AuthContext';
import { healthRecordsApi } from '../../api';
import { HealthRecord } from '../../types';
import { colors, spacing, fontSize, borderRadius } from '../../theme';

const RECORD_TYPE_LABELS: Record<string, string> = {
  diagnosis: '🩺 Diagnosis',
  lab_result: '🧪 Lab Result',
  prescription: '💊 Prescription',
  note: '📝 Note',
  imaging: '📷 Imaging',
  allergy: '⚠️ Allergy',
  vaccination: '💉 Vaccination',
};

export function HealthProfileScreen() {
  const { user, logout } = useAuth();
  const [records, setRecords] = useState<HealthRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchRecords = useCallback(async () => {
    if (!user) return;
    try {
      const { data } = await healthRecordsApi.getForPatient(user.id);
      setRecords(data.data.records);
    } catch {
      // Records may be empty for new users
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [user]);

  useEffect(() => {
    fetchRecords();
  }, [fetchRecords]);

  const onRefresh = () => {
    setRefreshing(true);
    fetchRecords();
  };

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Logout', style: 'destructive', onPress: () => logout() },
    ]);
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Profile Header */}
        <Card style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {user?.firstName ? user.firstName[0].toUpperCase() : '👤'}
            </Text>
          </View>
          <Text style={styles.name}>
            {user?.firstName && user?.lastName
              ? `${user.firstName} ${user.lastName}`
              : 'Patient'}
          </Text>
          <Text style={styles.phone}>{user?.phone}</Text>
          <View style={styles.roleBadge}>
            <Text style={styles.roleText}>{user?.role?.toUpperCase()}</Text>
          </View>
        </Card>

        {/* QR Code Placeholder */}
        <Card style={styles.qrCard}>
          <Text style={styles.sectionTitle}>Patient QR Code</Text>
          <View style={styles.qrPlaceholder}>
            <Text style={styles.qrIcon}>📱</Text>
            <Text style={styles.qrText}>QR Code</Text>
            <Text style={styles.qrSubtext}>
              Patient ID: {user?.id?.slice(0, 8)}...
            </Text>
          </View>
          <Text style={styles.qrHint}>
            Show this QR code at the clinic for quick check-in.
          </Text>
        </Card>

        {/* Health Records */}
        <Text style={styles.sectionHeading}>Medical History</Text>
        {loading ? (
          <Card>
            <Text style={styles.loadingText}>Loading records...</Text>
          </Card>
        ) : records.length === 0 ? (
          <Card>
            <Text style={styles.emptyText}>No health records yet.</Text>
            <Text style={styles.emptySubtext}>
              Your medical records will appear here after your first visit.
            </Text>
          </Card>
        ) : (
          records.map((record) => (
            <Card key={record.id} style={styles.recordCard}>
              <View style={styles.recordHeader}>
                <Text style={styles.recordType}>
                  {RECORD_TYPE_LABELS[record.recordType] || record.recordType}
                </Text>
                <Text style={styles.recordDate}>
                  {new Date(record.createdAt).toLocaleDateString()}
                </Text>
              </View>
              <Text style={styles.recordTitle}>{record.title}</Text>
              <Text style={styles.recordDescription} numberOfLines={3}>
                {record.description}
              </Text>
            </Card>
          ))
        )}

        <Button
          title="Logout"
          onPress={handleLogout}
          variant="danger"
          style={styles.logoutButton}
        />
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
    paddingBottom: spacing.xxl,
  },
  profileCard: {
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  avatarText: {
    fontSize: fontSize.xxl,
    fontWeight: '700',
    color: colors.primary,
  },
  name: {
    fontSize: fontSize.xl,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  phone: {
    fontSize: fontSize.md,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  roleBadge: {
    backgroundColor: colors.primaryLight,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
  },
  roleText: {
    fontSize: fontSize.xs,
    fontWeight: '700',
    color: colors.primary,
    letterSpacing: 1,
  },
  qrCard: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontSize: fontSize.sm,
    fontWeight: '700',
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: spacing.md,
  },
  qrPlaceholder: {
    width: 160,
    height: 160,
    borderWidth: 2,
    borderColor: colors.border,
    borderStyle: 'dashed',
    borderRadius: borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  qrIcon: {
    fontSize: 40,
    marginBottom: spacing.sm,
  },
  qrText: {
    fontSize: fontSize.md,
    fontWeight: '600',
    color: colors.text,
  },
  qrSubtext: {
    fontSize: fontSize.xs,
    color: colors.textLight,
    marginTop: spacing.xs,
  },
  qrHint: {
    fontSize: fontSize.xs,
    color: colors.textLight,
    textAlign: 'center',
  },
  sectionHeading: {
    fontSize: fontSize.xl,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.md,
  },
  recordCard: {
    marginBottom: spacing.sm,
  },
  recordHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  recordType: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.primary,
  },
  recordDate: {
    fontSize: fontSize.xs,
    color: colors.textLight,
  },
  recordTitle: {
    fontSize: fontSize.md,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  recordDescription: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  loadingText: {
    fontSize: fontSize.md,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  emptyText: {
    fontSize: fontSize.md,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  emptySubtext: {
    fontSize: fontSize.sm,
    color: colors.textLight,
    textAlign: 'center',
  },
  logoutButton: {
    marginTop: spacing.xl,
  },
});
