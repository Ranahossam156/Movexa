import React from 'react';
import { Text, TextProps } from 'react-native';
import { colors, typography } from '../../core/theme';
import { useResponsive } from '../hooks/useResponsive';

interface AppTextProps extends TextProps {
  variant?: 'title' | 'body' | 'label' | 'caption';
  color?: string;
}

export const AppText: React.FC<AppTextProps> = ({
  variant = 'body',
  color = colors.textPrimary,
  style,
  ...rest
}) => {
  const { moderateScale } = useResponsive();

  const variantStyle = {
    title: {
      fontSize: moderateScale(typography.sizes.title),
      fontWeight: typography.weights.bold,
      letterSpacing: typography.letterSpacing.title,
    },
    body: {
      fontSize: moderateScale(typography.sizes.body),
      fontWeight: typography.weights.regular,
    },
    label: {
      fontSize: moderateScale(typography.sizes.label),
      fontWeight: typography.weights.semiBold,
    },
    caption: {
      fontSize: moderateScale(typography.sizes.caption),
      fontWeight: typography.weights.medium,
    },
  }[variant];

  return <Text style={[variantStyle, { color }, style]} {...rest} />;
};
