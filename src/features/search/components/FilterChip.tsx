import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../../../shared/hooks/useTheme';
import { AppText } from '../../../shared/components/AppText';
import { radii, spacing, typography } from '../../../core/theme';

interface FilterChipProps {
  label: string;
  selected: boolean;
  onPress: () => void;
  isRTL?: boolean;
}

export const FilterChip: React.FC<FilterChipProps> = ({
  label,
  selected,
  onPress,
  isRTL = false,
}) => {
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={[
        styles.chip,
        { borderColor: colors.primary },
        selected && { backgroundColor: colors.primary },
        isRTL && styles.rtlFlip,
      ]}
    >
      <AppText
        variant="caption"
        color={selected ? colors.onPrimary : colors.primary}
        style={styles.text}
      >
        {label}
      </AppText>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: spacing.md + 2,
    paddingVertical: spacing.sm,
    borderRadius: radii.full,
    borderWidth: 1.5,
    backgroundColor: 'transparent',
  },
  text: {
    fontWeight: typography.weights.semiBold,
  },
  rtlFlip: {
    transform: [{ scaleX: -1 }],
  },
});
