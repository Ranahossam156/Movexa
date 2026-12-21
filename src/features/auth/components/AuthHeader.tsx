import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';
import { colors, radii, spacing, typography } from '../../../core/theme';
import { AppText } from '../../../shared/components/AppText';
import { useRTL } from '../../../shared/hooks/useRTL';

interface AuthHeaderProps {
  languageLabel: string;
  onBackPress?: () => void;
  onToggleLanguage: () => void;
}

export const AuthHeader: React.FC<AuthHeaderProps> = ({
  languageLabel,
  onBackPress,
  onToggleLanguage,
}) => {
  const { isRTL, flexDirection } = useRTL();

  return (
    <View style={[styles.headerRow, { flexDirection }]}>
      {onBackPress ? (
        <TouchableOpacity
          onPress={onBackPress}
          style={styles.backButton}
          hitSlop={12}
        >
          <Ionicons
            name={isRTL ? 'arrow-forward' : 'arrow-back'}
            size={24}
            color={colors.textPrimary}
          />
        </TouchableOpacity>
      ) : (
        <View style={styles.backButton} />
      )}

      <TouchableOpacity onPress={onToggleLanguage} style={styles.langButton}>
        <AppText
          variant="caption"
          color={colors.primary}
          style={styles.langText}
        >
          {languageLabel}
        </AppText>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  headerRow: {
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  langButton: {
    paddingHorizontal: spacing.sm + 4,
    paddingVertical: spacing.xs + 2,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  langText: { fontWeight: typography.weights.semiBold },
});
