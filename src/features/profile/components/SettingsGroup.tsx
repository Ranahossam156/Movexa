import React from 'react';
import { View, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { spacing } from '../../../core/theme';
import { useRTL } from '../../../shared/hooks/useRTL';
import { useTheme } from '../../../shared/hooks/useTheme';

interface SettingsGroupProps {
  children: React.ReactNode;
  /** Offset aligned with row icons so separators match iOS-style grouped lists. */
  separatorInsetOffset?: number;
  style?: StyleProp<ViewStyle>;
}

export const SettingsGroup: React.FC<SettingsGroupProps> = ({
  children,
  separatorInsetOffset,
  style,
}) => {
  const { isRTL } = useRTL();
  const { colors } = useTheme();

  const items = React.Children.toArray(children).filter(Boolean);
  const insetStyle =
    separatorInsetOffset !== undefined
      ? isRTL
        ? { marginRight: separatorInsetOffset }
        : { marginLeft: separatorInsetOffset }
      : undefined;

  return (
    <View
      style={[
        styles.group,
        { backgroundColor: colors.surface, borderColor: colors.border },
        style,
      ]}
    >
      {items.map((child, index) => (
        <React.Fragment key={index}>
          {index > 0 && (
            <View
              style={[
                styles.separator,
                insetStyle,
                { backgroundColor: colors.border },
              ]}
            />
          )}
          {child}
        </React.Fragment>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  group: {
    borderRadius: 14,
    borderWidth: StyleSheet.hairlineWidth,
    overflow: 'hidden',
    marginBottom: spacing.lg,
  },
  separator: {
    height: StyleSheet.hairlineWidth,
  },
});
