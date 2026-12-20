import React, { useState } from 'react';
import { View, TextInput, StyleSheet, TextInputProps } from 'react-native';
import { colors, radii, spacing, typography } from '../../../core/theme';
import { AppText } from '../../../shared/components/AppText';
import { useRTL } from '../../../shared/hooks/useRTL';
import { useResponsive } from '../../../shared/hooks/useResponsive';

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
          { flexDirection, height: moderateScale(58) },
          focused && styles.focused,
          Boolean(error) && !focused && styles.errorBorder,
        ]}
      >
        {renderLeftIcon && <View>{renderLeftIcon(iconColor)}</View>}

        <TextInput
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
              textAlign,
              writingDirection,
              fontSize: moderateScale(typography.sizes.label),
            },
            focused && { color: colors.primary },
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
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: 'transparent',
    paddingHorizontal: spacing.md,
  },
  focused: {
    backgroundColor: colors.surfaceFocused,
    borderColor: colors.borderFocused,
  },
  errorBorder: {
    borderColor: colors.primary,
  },
  input: {
    flex: 1,
    color: colors.textPrimary,
    fontWeight: typography.weights.medium,
  },
  errorText: {
    marginTop: 6,
    marginHorizontal: 8,
  },
});
