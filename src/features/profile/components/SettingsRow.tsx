import React from 'react';
import { View, StyleSheet } from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';
import { spacing } from '../../../core/theme';
import { AppText } from '../../../shared/components/AppText';
import { useRTL } from '../../../shared/hooks/useRTL';
import { useTheme } from '../../../shared/hooks/useTheme';

interface SettingsRowProps {
  icon: React.ComponentProps<typeof Ionicons>['name'];
  label: string;
  trailing: React.ReactNode;
  iconSize: number;
}

export const SettingsRow: React.FC<SettingsRowProps> = ({
  icon,
  label,
  trailing,
  iconSize,
}) => {
  const { flexDirection, textAlign } = useRTL();
  const { colors } = useTheme();

  return (
    <View style={[styles.row, { flexDirection }]}>
      <Ionicons name={icon} size={iconSize} color={colors.textSecondary} />
      <AppText
        variant="label"
        color={colors.textPrimary}
        numberOfLines={1}
        style={[styles.rowLabel, { textAlign }]}
      >
        {label}
      </AppText>
      {trailing}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    minHeight: 60,
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  rowLabel: {
    flex: 1,
  },
});
