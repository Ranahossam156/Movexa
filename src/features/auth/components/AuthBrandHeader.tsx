import React from 'react';
import { View, StyleSheet } from 'react-native';
import { spacing } from '../../../core/theme';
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
  heading: {
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
});
