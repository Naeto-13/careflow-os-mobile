import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SymptomInputScreen } from '../screens/SymptomInput/SymptomInputScreen';
import { ClinicFinderScreen } from '../screens/ClinicFinder/ClinicFinderScreen';
import { HealthProfileScreen } from '../screens/HealthProfile/HealthProfileScreen';
import { MainTabParamList } from './types';
import { colors, fontSize } from '../theme';

const Tab = createBottomTabNavigator<MainTabParamList>();

function TabIcon({ icon, focused }: { icon: string; focused: boolean }) {
  return (
    <Text style={[styles.icon, focused && styles.iconFocused]}>{icon}</Text>
  );
}

export function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textLight,
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabLabel,
        headerTitleStyle: styles.headerTitle,
        headerStyle: styles.header,
      }}
    >
      <Tab.Screen
        name="SymptomInput"
        component={SymptomInputScreen}
        options={{
          title: 'Triage',
          tabBarIcon: ({ focused }) => <TabIcon icon="🩺" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="ClinicFinder"
        component={ClinicFinderScreen}
        options={{
          title: 'Clinics',
          tabBarIcon: ({ focused }) => <TabIcon icon="🏥" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="HealthProfile"
        component={HealthProfileScreen}
        options={{
          title: 'Profile',
          tabBarIcon: ({ focused }) => <TabIcon icon="👤" focused={focused} />,
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.surface,
    borderTopColor: colors.border,
    paddingBottom: 4,
    height: 60,
  },
  tabLabel: {
    fontSize: fontSize.xs,
    fontWeight: '600',
  },
  icon: {
    fontSize: 22,
    opacity: 0.5,
  },
  iconFocused: {
    opacity: 1,
  },
  header: {
    backgroundColor: colors.surface,
    shadowColor: 'transparent',
    elevation: 0,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerTitle: {
    fontSize: fontSize.lg,
    fontWeight: '700',
    color: colors.text,
  },
});
