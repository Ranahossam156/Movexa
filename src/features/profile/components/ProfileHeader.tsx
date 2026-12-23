import React, { useMemo } from 'react';
import { View, StyleSheet } from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';
import { radii, spacing, typography } from '../../../core/theme';
import { AppText } from '../../../shared/components/AppText';
import { useRTL } from '../../../shared/hooks/useRTL';
import { useTheme } from '../../../shared/hooks/useTheme';

interface ProfileHeaderProps {
  name?: string | null;
  email?: string | null;
  fallbackName: string;
  iconSize: number;
}

const getInitials = (name?: string | null): string | null => {
  const parts = name?.trim().split(/\s+/).filter(Boolean) ?? [];
  if (parts.length === 0) {
    return null;
  }
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
};

export const ProfileHeader: React.FC<ProfileHeaderProps> = ({
  name,
  email,
  fallbackName,
  iconSize,
}) => {
  const { flexDirection, textAlign } = useRTL();
  const { colors } = useTheme();
  const initials = useMemo(() => getInitials(name), [name]);

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
          flexDirection,
        },
      ]}
    >
      <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
        {initials ? (
          <AppText
            variant="label"
            color={colors.onPrimary}
            style={styles.initials}
          >
            {initials}
          </AppText>
        ) : (
          <Ionicons name="person" size={iconSize} color={colors.onPrimary} />
        )}
      </View>

      <View style={styles.identityText}>
        <AppText
          variant="label"
          numberOfLines={1}
          style={[styles.name, { textAlign }]}
        >
          {name || fallbackName}
        </AppText>
        {email ? (
          <AppText
            variant="caption"
            color={colors.textSecondary}
            numberOfLines={1}
            style={{ textAlign }}
          >
            {email}
          </AppText>
        ) : null}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 14,
    borderWidth: StyleSheet.hairlineWidth,
    overflow: 'hidden',
    marginBottom: spacing.lg,
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: radii.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    fontWeight: typography.weights.bold,
  },
  identityText: {
    flex: 1,
    minWidth: 0,
  },
  name: {
    fontSize: 17,
    lineHeight: 26,
    fontWeight: typography.weights.bold,
  },
});
