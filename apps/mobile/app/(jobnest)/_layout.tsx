import React from 'react';
import { Stack } from 'expo-router';
import { JobNestProvider } from '../../src/jobnest/JobNestContext';

export default function JobNestLayout() {
  return (
    <JobNestProvider>
      <Stack
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
          contentStyle: { backgroundColor: '#FFFFFF' },
        }}
      >
        <Stack.Screen name="splash" />
        <Stack.Screen name="language" />
        <Stack.Screen name="role-select" />
        <Stack.Screen name="worker-login" />
        <Stack.Screen name="owner-login" />
        <Stack.Screen name="job-type" />
        <Stack.Screen name="full-time-details" />
        <Stack.Screen name="part-time-details" />
        <Stack.Screen name="profile-loading" />
        <Stack.Screen name="candidate-home" />
        <Stack.Screen name="employer-home" />
        <Stack.Screen name="admin-home" />
        <Stack.Screen name="job-details" />
      </Stack>
    </JobNestProvider>
  );
}
