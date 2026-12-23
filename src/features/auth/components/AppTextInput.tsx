import React, { useState } from 'react';
import { View, TextInput, StyleSheet, TextInputProps } from 'react-native';
import { radii, spacing, typography } from '../../../core/theme';
import { AppText } from '../../../shared/components/AppText';
import { useRTL } from '../../../shared/hooks/useRTL';
import { useResponsive } from '../../../shared/hooks/useResponsive';
import { useTheme } from '../../../shared/hooks/useTheme';

export interface AppTextInputProps extends TextInputProps {
  error?: string;
  renderLeftIcon?: (color: string) => React.ReactNode;
  renderRightIcon?: (color: string) => React.ReactNode;
}

export const AppTextInput: React.FC<AppTextInputProps> = ({
  error,
  value,
  onFocus,
  onBlur,
  renderLeftIcon,
  renderRightIcon,
  style,
  ...rest
}) => {
  const { flexDirection, textAlign, writingDirection } = useRTL();
  const { moderateScale } = useResponsive();
  const { colors } = useTheme();
  const [focused, setFocused] = useState(false);

  const iconColor = focused
    ? colors.primary
    : value
    ? colors.textPrimary
    : colors.textSecondary;

  return (
    <View>
      <View
        style={[
          styles.container,
          {
            flexDirection,
            height: moderateScale(58),
            backgroundColor: focused ? colors.surfaceFocused : colors.surface,
            borderColor: focused
              ? colors.borderFocused
              : error
              ? colors.primary
              : 'transparent',
          },
        ]}
      >
        {renderLeftIcon && <View>{renderLeftIcon(iconColor)}</View>}

        <TextInput
          key={writingDirection}
          {...rest}
          value={value}
          placeholderTextColor={colors.textSecondary}
          selectionColor={focused ? colors.primary : colors.textPrimary}
          onFocus={e => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={e => {
            setFocused(false);
            onBlur?.(e);
          }}
          style={[
            styles.input,
            {
              color: focused ? colors.primary : colors.textPrimary,
              textAlign,
              writingDirection,
              fontSize: moderateScale(typography.sizes.label),
            },
            style,
          ]}
        />

        {renderRightIcon && <View>{renderRightIcon(iconColor)}</View>}
      </View>

      {error ? (
        <AppText
          variant="caption"
          color={colors.primary}
          style={[styles.errorText, { textAlign }]}
        >
          {error}
        </AppText>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: 12,
    borderRadius: radii.md,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
  },
  input: {
    flex: 1,
    fontWeight: typography.weights.medium,
  },
  errorText: {
    marginTop: 6,
    marginHorizontal: 8,
  },
});
