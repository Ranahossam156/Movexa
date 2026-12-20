import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';
import { colors, spacing, typography } from '../../../core/theme';
import { AppText } from '../../../shared/components/AppText';
import { useRTL } from '../../../shared/hooks/useRTL';

interface AppCheckboxProps {
  label: string;
  checked: boolean;
  onToggle: () => void;
}

export const AppCheckbox: React.FC<AppCheckboxProps> = ({
  label,
  checked,
  onToggle,
}) => {
  const { flexDirection } = useRTL();

  return (
    <TouchableOpacity
      activeOpacity={0.75}
      style={[styles.row, { flexDirection }]}
      onPress={onToggle}
    >
      <View style={[styles.checkbox, checked && styles.checkboxChecked]}>
        {checked && (
          <Ionicons name="checkmark" size={14} color={colors.textPrimary} />
        )}
      </View>
      <AppText variant="caption" style={styles.label}>
        {label}
      </AppText>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  row: {
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    gap: 10,
    marginVertical: spacing.xs,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: colors.primary,
  },
  label: {
    fontWeight: typography.weights.semiBold,
  },
});
