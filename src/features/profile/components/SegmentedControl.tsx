import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { radii, spacing } from '../../../core/theme';
import { AppText } from '../../../shared/components/AppText';
import { useTheme } from '../../../shared/hooks/useTheme';
import { useRTL } from '../../../shared/hooks/useRTL';

export interface SegmentedOption<T extends string> {
  code: T;
  label: string;
}

interface SegmentedControlProps<T extends string> {
  options: ReadonlyArray<SegmentedOption<T>>;
  value: T;
  onChange: (code: T) => void;
}

export const SegmentedControl = <T extends string>({
  options,
  value,
  onChange,
}: SegmentedControlProps<T>) => {
  const { colors } = useTheme();
const { flexDirection } = useRTL();
  return (
    <View style={[styles.segments, { flexDirection, backgroundColor: colors.background }]}>
      {options.map(({ code, label }) => {
        const selected = code === value;
        return (
          <TouchableOpacity
            key={code}
            onPress={() => {
              if (!selected) {
                onChange(code);
              }
            }}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            hitSlop={{ top: 8, bottom: 8 }}
            style={[
              styles.segment,
              selected && { backgroundColor: colors.surface },
            ]}
          >
            <AppText
              variant="caption"
              color={selected ? colors.textPrimary : colors.textSecondary}
            >
              {label}
            </AppText>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  segments: {
    flexDirection: 'row',
    padding: 3,
    borderRadius: radii.full,
  },
  segment: {
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 6,
    borderRadius: radii.full,
  },
});
