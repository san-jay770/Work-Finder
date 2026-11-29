import React from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Colors } from '@workapp/design-system';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" backgroundColor={Colors.background} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: Colors.background },
          animation: 'fade',
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="(jobnest)" />
        <Stack.Screen name="role-select" />
        <Stack.Screen name="(auth)/login" />
        <Stack.Screen name="(onboarding)/worker-type" />
        <Stack.Screen name="(onboarding)/worker-fulltime" />
        <Stack.Screen name="(onboarding)/worker-parttime" />
        <Stack.Screen name="(onboarding)/worker-review" />
        <Stack.Screen name="(onboarding)/owner-onboarding" />
        <Stack.Screen name="(worker)" />
        <Stack.Screen name="(owner)" />
      </Stack>
    </SafeAreaProvider>
  );
}
