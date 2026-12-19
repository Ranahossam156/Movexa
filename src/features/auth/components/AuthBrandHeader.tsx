import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors, spacing, typography } from '../../../core/theme';
import { AppText } from '../../../shared/components/AppText';
import Logo from '../../../assets/images/logo.svg';
interface AuthBrandHeaderProps {
  title: string;
}

export const AuthBrandHeader: React.FC<AuthBrandHeaderProps> = ({ title }) => (
  <>
    <View style={styles.logoContainer}>
      <Logo width={100} height={100} />
    </View>
    <AppText variant="title" style={styles.heading}>
      {title}
    </AppText>
  </>
);

const styles = StyleSheet.create({
  logoContainer: {
    alignItems: 'center',
    marginTop: spacing.lg,
    marginBottom: spacing.md,
  },
  logoText: {
    fontSize: 82,
    lineHeight: 90,
    fontWeight: typography.weights.black,
    color: colors.primary,
  },
  heading: {
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
});
