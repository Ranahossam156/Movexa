import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { typography } from '../../../core/theme';
import { AppText } from '../../../shared/components/AppText';
import { useRTL } from '../../../shared/hooks/useRTL';
import { useTheme } from '../../../shared/hooks/useTheme';

interface AuthFooterLinkProps {
  promptText: string;
  actionText: string;
  onActionPress?: () => void;
}

export const AuthFooterLink: React.FC<AuthFooterLinkProps> = ({
  promptText,
  actionText,
  onActionPress,
}) => {
  const { flexDirection } = useRTL();
  const { colors } = useTheme();

  return (
    <View style={[styles.row, { flexDirection }]}>
      <AppText variant="caption" color={colors.textSecondary}>
        {promptText}
      </AppText>
      <TouchableOpacity onPress={onActionPress}>
        <AppText
          variant="caption"
          color={colors.primary}
          style={styles.actionText}
        >
          {actionText}
        </AppText>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    marginTop: 'auto',
  },
  actionText: {
    fontWeight: typography.weights.bold,
  },
});
