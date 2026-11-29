import React from 'react';
import {
  View,
  StyleSheet,
  useWindowDimensions,
  SafeAreaView,
  ViewStyle,
} from 'react-native';

interface JobNestContainerProps {
  children: React.ReactNode;
  style?: ViewStyle;
  contentStyle?: ViewStyle;
  disableHorizontalPadding?: boolean;
}

/**
 * JobNestContainer: Fits 100% of the viewport/page edge-to-edge.
 * Provides clean safe area support and responsive horizontal padding.
 */
export const JobNestContainer: React.FC<JobNestContainerProps> = ({
  children,
  style,
  contentStyle,
  disableHorizontalPadding = false,
}) => {
  const { width } = useWindowDimensions();

  // Clean responsive horizontal page padding
  const horizontalPadding = disableHorizontalPadding
    ? 0
    : width < 360
    ? 16
    : width < 480
    ? 20
    : 24;

  return (
    <SafeAreaView style={[styles.root, style]}>
      <View
        style={[
          styles.container,
          { paddingHorizontal: horizontalPadding },
          contentStyle,
        ]}
      >
        {children}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    width: '100%',
    height: '100%',
    backgroundColor: '#FFFFFF',
  },
  container: {
    flex: 1,
    width: '100%',
    height: '100%',
    backgroundColor: '#FFFFFF',
  },
});
