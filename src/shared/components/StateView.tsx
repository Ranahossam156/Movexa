import React from 'react';
import { View, StyleSheet } from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';
import { spacing } from '../../core/theme';
import { AppText } from './AppText';
import { CustomButton } from './CustomButton';
import { useResponsive } from '../hooks/useResponsive';
import { useTheme } from '../hooks/useTheme';

interface StateViewProps {
  icon: React.ComponentProps<typeof Ionicons>['name'];
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onActionPress?: () => void;
}

export const StateView: React.FC<StateViewProps> = ({
  icon,
  title,
  subtitle,
  actionLabel,
  onActionPress,
}) => {
  const { moderateScale } = useResponsive();
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      <Ionicons
        name={icon}
        size={moderateScale(56)}
        color={colors.textSecondary}
      />
      <AppText variant="label" style={styles.title}>
        {title}
      </AppText>
      {subtitle ? (
        <AppText
          variant="body"
          color={colors.textSecondary}
          style={styles.subtitle}
        >
          {subtitle}
        </AppText>
      ) : null}
      {actionLabel && onActionPress ? (
        <CustomButton
          title={actionLabel}
          onPress={onActionPress}
          style={styles.button}
        />
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    gap: spacing.sm,
  },
  title: {
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  button: {
    minWidth: 160,
    paddingHorizontal: spacing.lg,
  },
});
