import React from 'react';
import { View, StyleSheet } from 'react-native';
import { AppText } from '../../../shared/components/AppText';
import { spacing, typography } from '../../../core/theme';
import { useTheme } from '../../../shared/hooks/useTheme';

interface LabeledDividerProps {
  label: string;
}

export const LabeledDivider: React.FC<LabeledDividerProps> = ({ label }) => {
  const { colors } = useTheme();

  return (
    <View style={styles.row}>
      <View style={[styles.line, { backgroundColor: colors.divider }]} />
      <AppText variant="caption" color={colors.textPrimary} style={styles.text}>
        {label}
      </AppText>
      <View style={[styles.line, { backgroundColor: colors.divider }]} />
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  line: {
    flex: 1,
    height: 1,
  },
  text: {
    marginHorizontal: spacing.md,
    fontWeight: typography.weights.semiBold,
  },
});
