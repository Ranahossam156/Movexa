import React, { useMemo } from 'react';
import { TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from '@react-native-vector-icons/ionicons';
import { useTranslation } from 'react-i18next';
import { spacing, typography, ThemeMode } from '../../../core/theme';
import { changeAppLanguage, SupportedLanguage } from '../../../core/i18n';
import { useAuthStore } from '../../auth/store/useAuthStore';
import { useFavoritesStore } from '../../favorites/store/useFavoritesStore';
import { AppText } from '../../../shared/components/AppText';
import { useRTL } from '../../../shared/hooks/useRTL';
import { useResponsive } from '../../../shared/hooks/useResponsive';
import { useLocalizedNumber } from '../../../shared/hooks/useLocalizedNumber';
import { useTheme } from '../../../shared/hooks/useTheme';
import { ProfileHeader } from '../components/ProfileHeader';
import { SettingsGroup } from '../components/SettingsGroup';
import { SettingsRow } from '../components/SettingsRow';
import {
  SegmentedControl,
  SegmentedOption,
} from '../components/SegmentedControl';

const LANGUAGES: ReadonlyArray<SegmentedOption<SupportedLanguage>> = [
  { code: 'en', label: 'English' },
  { code: 'ar', label: 'العربية' },
];

export const ProfileScreen: React.FC = () => {
  const { t, i18n } = useTranslation();
  const insets = useSafeAreaInsets();
  const { isRTL, flexDirection, textAlign } = useRTL();
  const { moderateScale, isTablet } = useResponsive();
  const { format } = useLocalizedNumber();
  const { mode, isDark, colors, setTheme } = useTheme();

  const userEmail = useAuthStore(s => s.userEmail);
  const userName = useAuthStore(s => s.userName);
  const logout = useAuthStore(s => s.logout);
  const favoritesCount = useFavoritesStore(
    s => Object.keys(s.favorites).length,
  );

  const activeLang: SupportedLanguage = i18n.language === 'ar' ? 'ar' : 'en';
  const iconSize = moderateScale(21);
  const separatorInsetOffset = spacing.md + iconSize + spacing.md;

  const themeOptions = useMemo<ReadonlyArray<SegmentedOption<ThemeMode>>>(
    () => [
      { code: 'light', label: t('profile.light') },
      { code: 'dark', label: t('profile.dark') },
    ],
    [t],
  );

  const styles = useMemo(
    () =>
      StyleSheet.create({
        screen: {
          flex: 1,
          backgroundColor: colors.background,
        },
        body: {
          flexGrow: 1,
          paddingTop: insets.top + spacing.md,
          paddingBottom: insets.bottom + spacing.xl,
          paddingHorizontal: isTablet ? spacing.xl * 1.5 : spacing.md,
        },
        screenTitle: {
          fontSize: 28,
          lineHeight: 40,
          fontWeight: typography.weights.bold,
          marginBottom: spacing.md,
          textAlign,
        },
        sectionTitle: {
          marginBottom: spacing.sm,
          paddingHorizontal: spacing.xs,
          textAlign,
        },
        logout: {
          borderRadius: 14,
          borderWidth: StyleSheet.hairlineWidth,
          overflow: 'hidden',
          marginBottom: spacing.lg,
          minHeight: 52,
          alignItems: 'center',
          justifyContent: 'center',
          gap: spacing.sm,
          backgroundColor: colors.surface,
          borderColor: colors.border,
          flexDirection,
        },
        rtlFlip: {
          transform: [{ scaleX: -1 }],
        },
      }),
    [
      colors.background,
      colors.surface,
      colors.border,
      insets.top,
      insets.bottom,
      isTablet,
      textAlign,
      flexDirection,
    ],
  );

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.body}
      showsVerticalScrollIndicator={false}
    >
      <AppText variant="title" style={styles.screenTitle}>
        {t('profile.title')}
      </AppText>

      <ProfileHeader
        name={userName}
        email={userEmail}
        fallbackName={t('profile.guest')}
        iconSize={iconSize}
      />

      <AppText
        variant="label"
        color={colors.textSecondary}
        style={styles.sectionTitle}
      >
        {t('profile.settings')}
      </AppText>

      <SettingsGroup separatorInsetOffset={separatorInsetOffset}>
        <SettingsRow
          icon={isDark ? 'moon-outline' : 'sunny-outline'}
          label={t('profile.darkMode')}
          iconSize={iconSize}
          trailing={
            <SegmentedControl
              options={themeOptions}
              value={mode}
              onChange={setTheme}
            />
          }
        />
        <SettingsRow
          icon="language-outline"
          label={t('profile.language')}
          iconSize={iconSize}
          trailing={
            <SegmentedControl
              options={LANGUAGES}
              value={activeLang}
              onChange={changeAppLanguage}
            />
          }
        />
      </SettingsGroup>

      <SettingsGroup>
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
      </SettingsGroup>

      <TouchableOpacity
        onPress={logout}
        activeOpacity={0.65}
        accessibilityRole="button"
        style={styles.logout}
      >
        <Ionicons
          name="log-out-outline"
          size={iconSize}
          color={colors.danger}
          style={isRTL ? styles.rtlFlip : undefined}
        />
        <AppText variant="label" color={colors.danger}>
          {t('profile.logout')}
        </AppText>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  body: {
    flexGrow: 1,
    alignItems: 'center',
    paddingHorizontal: spacing.md,
  },
  container: {
    width: '100%',
    maxWidth: 500,
  },
  screenTitle: {
    fontSize: 28,
    lineHeight: 40,
    fontWeight: typography.weights.bold,
    marginBottom: spacing.md,
  },
  sectionTitle: {
    marginBottom: spacing.sm,
    paddingHorizontal: spacing.xs,
  },
  logout: {
    borderRadius: 14,
    borderWidth: StyleSheet.hairlineWidth,
    overflow: 'hidden',
    marginBottom: spacing.lg,
    minHeight: 52,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  rtlFlip: {
    transform: [{ scaleX: -1 }],
  },
});
