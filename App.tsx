import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { AuthProvider } from './src/context/AuthContext';
import { TriageProvider } from './src/context/TriageContext';
import { AppNavigator } from './src/navigation/AppNavigator';

export default function App() {
  return (
    <AuthProvider>
      <TriageProvider>
        <StatusBar style="dark" />
        <AppNavigator />
      </TriageProvider>
    </AuthProvider>
  );
}
