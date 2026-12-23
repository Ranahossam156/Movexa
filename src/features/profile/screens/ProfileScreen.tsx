import React, { useMemo } from 'react';
import { View, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from '@react-native-vector-icons/ionicons';
import { useTranslation } from 'react-i18next';

import { radii, spacing, typography } from '../../../core/theme';
import { changeAppLanguage } from '../../../core/i18n';
import { useAuthStore } from '../../auth/store/useAuthStore';
import { useFavoritesStore } from '../../favorites/store/useFavoritesStore';
import { AppText } from '../../../shared/components/AppText';
import { useRTL } from '../../../shared/hooks/useRTL';
import { useResponsive } from '../../../shared/hooks/useResponsive';
import { useLocalizedNumber } from '../../../shared/hooks/useLocalizedNumber';
import { useTheme } from '../../../shared/hooks/useTheme';

const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'ar', label: 'العربية' },
] as const;

const getInitials = (name?: string | null): string | null => {
  const parts = name?.trim().split(/\s+/).filter(Boolean) ?? [];
  if (parts.length === 0) return null;
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
};

interface SettingsRowProps {
  icon: React.ComponentProps<typeof Ionicons>['name'];
  label: string;
  trailing: React.ReactNode;
  iconSize: number;
}

const SettingsRow: React.FC<SettingsRowProps> = ({
  icon,
  label,
  trailing,
  iconSize,
}) => {
  const { flexDirection, textAlign } = useRTL();
  const { colors } = useTheme();

  return (
    <View style={[styles.row, { flexDirection }]}>
      <Ionicons name={icon} size={iconSize} color={colors.textSecondary} />
      <AppText
        variant="label"
        color={colors.textPrimary}
        numberOfLines={1}
        style={[styles.rowLabel, { textAlign }]}
      >
        {label}
      </AppText>
      {trailing}
    </View>
  );
};

interface SegmentedProps<T extends string> {
  options: ReadonlyArray<{ code: T; label: string }>;
  value: T;
  onChange: (code: T) => void;
}

const Segmented = <T extends string>({
  options,
  value,
  onChange,
}: SegmentedProps<T>) => {
  const { colors } = useTheme();

  return (
    <View style={[styles.segments, { backgroundColor: colors.background }]}>
      {options.map(({ code, label }) => {
        const selected = code === value;
        return (
          <TouchableOpacity
            key={code}
            onPress={() => {
              if (!selected) onChange(code);
            }}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            hitSlop={{ top: 8, bottom: 8 }}
            style={[
              styles.segment,
              selected && { backgroundColor: colors.surface },
            ]}
          >
            <AppText
              variant="caption"
              color={selected ? colors.textPrimary : colors.textSecondary}
            >
              {label}
            </AppText>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export const ProfileScreen: React.FC = () => {
  const { t, i18n } = useTranslation();
  const insets = useSafeAreaInsets();
  const { flexDirection, textAlign } = useRTL();
  const { moderateScale } = useResponsive();
  const { format } = useLocalizedNumber();
  const { isDark, colors, toggleTheme } = useTheme();

  const userEmail = useAuthStore(s => s.userEmail);
  const userName = useAuthStore(s => s.userName);
  const logout = useAuthStore(s => s.logout);
  const favoritesCount = useFavoritesStore(
    s => Object.keys(s.favorites).length,
  );

  const activeLang = i18n.language === 'ar' ? 'ar' : 'en';
  const initials = useMemo(() => getInitials(userName), [userName]);
  const iconSize = moderateScale(21);
  const dangerColor =
    (colors as typeof colors & { danger?: string }).danger ?? '#EF4444';

  const surface = {
    backgroundColor: colors.surface,
    borderColor: colors.border,
  };

  const inset = spacing.md + iconSize + spacing.md;
  const separatorInset =
    flexDirection === 'row-reverse'
      ? { marginRight: inset }
      : { marginLeft: inset };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={[
        styles.body,
        {
          paddingTop: insets.top + spacing.md,
          paddingBottom: insets.bottom + spacing.xl,
        },
      ]}
      showsVerticalScrollIndicator={false}
    >
      <AppText
        variant="title"
        color={colors.textPrimary}
        style={[styles.screenTitle, { textAlign }]}
      >
        {t('profile.title')}
      </AppText>

      <View style={[styles.group, styles.identity, surface, { flexDirection }]}>
        <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
          {initials ? (
            <AppText variant="label" style={styles.initials}>
              {initials}
            </AppText>
          ) : (
            <Ionicons name="person" size={iconSize} color="#FFFFFF" />
          )}
        </View>
        <View style={styles.identityText}>
          <AppText
            variant="label"
            color={colors.textPrimary}
            numberOfLines={1}
            style={[styles.name, { textAlign }]}
          >
            {userName || t('profile.guest')}
          </AppText>
          {userEmail ? (
            <AppText
              variant="caption"
              color={colors.textSecondary}
              numberOfLines={1}
              style={{ textAlign }}
            >
              {userEmail}
            </AppText>
          ) : null}
        </View>
      </View>

      <AppText
        variant="label"
        color={colors.textSecondary}
        style={[styles.sectionTitle, { textAlign }]}
      >
        {t('profile.settings')}
      </AppText>

      <View style={[styles.group, surface]}>
        <SettingsRow
          icon={isDark ? 'moon-outline' : 'sunny-outline'}
          label={t('profile.darkMode')}
          iconSize={iconSize}
          trailing={
            <Segmented
              options={[
                { code: 'light', label: t('profile.light', 'Light') },
                { code: 'dark', label: t('profile.dark', 'Dark') },
              ]}
              value={isDark ? 'dark' : 'light'}
              onChange={() => toggleTheme()}
            />
          }
        />
        <View
          style={[
            styles.separator,
            separatorInset,
            { backgroundColor: colors.border },
          ]}
        />
        <SettingsRow
          icon="language-outline"
          label={t('profile.language')}
          iconSize={iconSize}
          trailing={
            <Segmented
              options={LANGUAGES}
              value={activeLang}
              onChange={changeAppLanguage}
            />
          }
        />
      </View>

      <View style={[styles.group, surface]}>
        <SettingsRow
          icon="bookmark-outline"
          label={t('profile.savedMovies')}
          iconSize={iconSize}
          trailing={
            <AppText variant="label" color={colors.textSecondary}>
              {format(favoritesCount, { useGrouping: false })}
            </AppText>
          }
        />
      </View>

      <TouchableOpacity
        onPress={logout}
        activeOpacity={0.65}
        accessibilityRole="button"
        style={[styles.group, styles.logout, surface, { flexDirection }]}
      >
        <Ionicons name="log-out-outline" size={iconSize} color={dangerColor} />
        <AppText variant="label" color={dangerColor}>
          {t('profile.logout')}
        </AppText>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  body: {
    width: '100%',
    maxWidth: 500,
    alignSelf: 'center',
    paddingHorizontal: spacing.md,
  },
  screenTitle: {
    fontSize: 28,
    lineHeight: 40,
    fontWeight: typography.weights.bold,
    marginBottom: spacing.md,
  },
  identity: {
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
    color: '#FFFFFF',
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
  sectionTitle: {
    marginBottom: spacing.sm,
    paddingHorizontal: spacing.xs,
  },
  group: {
    borderRadius: 14,
    borderWidth: StyleSheet.hairlineWidth,
    overflow: 'hidden',
    marginBottom: spacing.lg,
  },
  row: {
    minHeight: 60,
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  rowLabel: {
    flex: 1,
  },
  separator: {
    height: StyleSheet.hairlineWidth,
  },
  segments: {
    flexDirection: 'row',
    padding: 3,
    borderRadius: radii.full,
  },
  segment: {
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 6,
    borderRadius: radii.full,
  },
  logout: {
    minHeight: 52,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
});
