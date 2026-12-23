import React from 'react';
import { View, TouchableOpacity, Switch, StyleSheet } from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';
import { useTheme } from '../../../shared/hooks/useTheme';
import { useRTL } from '../../../shared/hooks/useRTL';
import { AppText } from '../../../shared/components/AppText';
import { spacing } from '../../../core/theme';

type IoniconName = React.ComponentProps<typeof Ionicons>['name'];

interface SettingsRowProps {
  icon: IoniconName;
  label: string;
  onPress?: () => void;
  valueText?: string;
  showChevron?: boolean;
  switchValue?: boolean;
  onSwitchChange?: (value: boolean) => void;
  accent?: boolean;
}

export const SettingsRow: React.FC<SettingsRowProps> = ({
  icon,
  label,
  onPress,
  valueText,
  showChevron = false,
  switchValue,
  onSwitchChange,
  accent = false,
}) => {
  const { colors } = useTheme();
  const { flexDirection, isRTL } = useRTL();
  const isSwitchRow = typeof switchValue === 'boolean' && !!onSwitchChange;

  const iconColor = accent ? colors.primary : colors.textPrimary;
  const labelColor = accent ? colors.primary : colors.textPrimary;

  const content = (
    <View style={[styles.row, { flexDirection }]}>
      <View style={[styles.left, { flexDirection }]}>
        <Ionicons name={icon} size={22} color={iconColor} />
        <AppText variant="label" color={labelColor} style={styles.label}>
          {label}
        </AppText>
      </View>

      <View style={[styles.right, { flexDirection }]}>
        {valueText ? (
          <AppText variant="label" color={colors.textPrimary}>
            {valueText}
          </AppText>
        ) : null}

        {isSwitchRow ? (
          <Switch
            value={switchValue}
            onValueChange={onSwitchChange}
            trackColor={{ false: colors.border, true: colors.primary }}
            thumbColor="#FFFFFF"
          />
        ) : showChevron ? (
          <Ionicons
            name={isRTL ? 'chevron-back' : 'chevron-forward'}
            size={18}
            color={colors.textSecondary}
          />
        ) : null}
      </View>
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity activeOpacity={0.75} onPress={onPress}>
        {content}
      </TouchableOpacity>
    );
  }

  return content;
};

const styles = StyleSheet.create({
  row: {
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.md + 2,
  },
  left: {
    alignItems: 'center',
    gap: spacing.md,
    flex: 1,
  },
  label: {
    fontSize: 16,
  },
  right: {
    alignItems: 'center',
    gap: spacing.sm,
  },
});
