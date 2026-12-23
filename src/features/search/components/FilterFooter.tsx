import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';

import { useRTL } from '../../../shared/hooks/useRTL';
import { useTheme } from '../../../shared/hooks/useTheme';
import { AppText } from '../../../shared/components/AppText';
import { radii, spacing, typography } from '../../../core/theme';

interface FilterFooterProps {
  onReset: () => void;
  onApply: () => void;
  resetLabel: string;
  applyLabel: string;
}

export const FilterFooter: React.FC<FilterFooterProps> = ({
  onReset,
  onApply,
  resetLabel,
  applyLabel,
}) => {
  const { colors } = useTheme();
  const { flexDirection } = useRTL();

  return (
    <View style={[styles.container, { flexDirection }]}>
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={onReset}
        style={[styles.button, { backgroundColor: colors.border }]}
      >
        <AppText
          variant="label"
          color={colors.onPrimary}
          style={styles.buttonText}
        >
          {resetLabel}
        </AppText>
      </TouchableOpacity>

      <TouchableOpacity
        activeOpacity={0.85}
        onPress={onApply}
        style={[styles.button, { backgroundColor: colors.primary }]}
      >
        <AppText
          variant="label"
          color={colors.onPrimary}
          style={styles.buttonText}
        >
          {applyLabel}
        </AppText>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    gap: spacing.md,
  },
  button: {
    flex: 1,
    height: 48,
    borderRadius: radii.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontWeight: typography.weights.bold,
  },
});
