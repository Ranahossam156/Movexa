import React from 'react';
import { View, StyleSheet } from 'react-native';
import { AppText } from '../../../shared/components/AppText';
import { colors, spacing, typography } from '../../../core/theme';

interface LabeledDividerProps {
  label: string;
}

export const LabeledDivider: React.FC<LabeledDividerProps> = ({ label }) => (
  <View style={styles.row}>
    <View style={styles.line} />
    <AppText variant="caption" color={colors.textPrimary} style={styles.text}>
      {label}
    </AppText>
    <View style={styles.line} />
  </View>
);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: colors.divider,
  },
  text: {
    marginHorizontal: spacing.md,
    fontWeight: typography.weights.semiBold,
  },
});
