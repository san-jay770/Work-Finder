import React from 'react';
import { StatusBar } from 'expo-status-bar';

/**
 * JobNestStatusBar sets the native device/browser status bar styling
 * without rendering any mock visual elements (e.g. 9:41, fake battery/wifi icons).
 */
export const JobNestStatusBar: React.FC<{ light?: boolean }> = ({ light = false }) => {
  return <StatusBar style={light ? 'light' : 'dark'} />;
};
