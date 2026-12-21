import React, { useState } from 'react';
import { View, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Defs, LinearGradient, Stop, Rect } from 'react-native-svg';
import Ionicons from '@react-native-vector-icons/ionicons';
import { useTranslation } from 'react-i18next';
import { colors, radii, spacing, typography } from '../../../core/theme';
import { AppText } from '../../../shared/components/AppText';
import { useRTL } from '../../../shared/hooks/useRTL';
import { useResponsive } from '../../../shared/hooks/useResponsive';
import { getPosterUrl } from '../../../core/config/env';
import Logo from '../../../assets/images/logo.svg';
import { Movie } from '../types/movie.types';
import { useLocalizedNumber } from '../../../shared/hooks/useLocalizedNumber';

interface HeroBannerProps {
  movie: Movie;
  onPressMovie: (movieId: number) => void;
  onSearchPress: () => void;
  onToggleLanguage: () => void;
  onLogout: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  movie,
  onPressMovie,
  onSearchPress,
  onToggleLanguage,
  onLogout,
}) => {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const { flexDirection, textAlign, isRTL } = useRTL();
  const { height, moderateScale } = useResponsive();
  const [imageError, setImageError] = useState(false);
  const { format } = useLocalizedNumber();

  const bannerHeight = Math.min(Math.max(height * 0.48, 340), 460);
  const backdropUrl = getPosterUrl(
    movie.backdrop_path ?? movie.poster_path,
    'w780',
  );

  return (
    <View style={[styles.container, { height: bannerHeight }]}>
      {backdropUrl && !imageError ? (
        <Image
          source={{ uri: backdropUrl }}
          style={StyleSheet.absoluteFill}
          resizeMode="cover"
          onError={() => setImageError(true)}
        />
      ) : (
        <View style={[StyleSheet.absoluteFill, styles.fallbackBackdrop]} />
      )}

      <Svg style={StyleSheet.absoluteFill} pointerEvents="none">
        <Defs>
          <LinearGradient id="heroScrim" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={colors.background} stopOpacity="0.65" />
            <Stop
              offset="0.35"
              stopColor={colors.background}
              stopOpacity="0.1"
            />
            <Stop
              offset="0.7"
              stopColor={colors.background}
              stopOpacity="0.55"
            />
            <Stop offset="1" stopColor={colors.background} stopOpacity="1" />
          </LinearGradient>
        </Defs>
        <Rect x="0" y="0" width="100%" height="100%" fill="url(#heroScrim)" />
      </Svg>

      <View
        style={[
          styles.topBar,
          { flexDirection, paddingTop: insets.top + spacing.sm },
        ]}
      >
        <Logo width={moderateScale(30)} height={moderateScale(30)} />

        <View style={[styles.actionsRow, { flexDirection }]}>
          <TouchableOpacity
            onPress={onSearchPress}
            style={styles.iconButton}
            hitSlop={8}
            activeOpacity={0.8}
          >
            <Ionicons
              name="search-outline"
              size={moderateScale(20)}
              color={colors.textPrimary}
            />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={onToggleLanguage}
            style={styles.langButton}
            activeOpacity={0.8}
          >
            <AppText variant="caption" style={styles.langText}>
              {t('common.switchLang')}
            </AppText>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={onLogout}
            style={styles.iconButton}
            accessibilityLabel={t('home.logout')}
            hitSlop={8}
          >
            <Ionicons
              name="log-out-outline"
              size={moderateScale(22)}
              color={colors.textPrimary}
            />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.content}>
        <AppText
          variant="title"
          numberOfLines={2}
          style={[styles.title, { textAlign }]}
        >
          {movie.title}
        </AppText>

        <View style={[styles.metaRow, { flexDirection }]}>
          <Ionicons name="star" size={14} color={colors.primary} />
          <AppText variant="caption" style={styles.ratingValue}>
            {format(movie.vote_average, {
              minimumFractionDigits: 1,
              maximumFractionDigits: 1,
            })}{' '}
          </AppText>
          {movie.release_date ? (
            <>
              <AppText variant="caption" color={colors.textSecondary}>
                •
              </AppText>
              <AppText variant="caption" color={colors.textSecondary}>
                {format(Number(movie.release_date.slice(0, 4)), {
                  useGrouping: false,
                })}
              </AppText>
            </>
          ) : null}
        </View>

        <View style={[styles.ctaRow, { flexDirection }]}>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => onPressMovie(movie.id)}
            style={[styles.primaryCta, { flexDirection }]}
          >
            <Ionicons
              name="play-circle"
              size={moderateScale(20)}
              color={colors.textPrimary}
            />
            <AppText variant="label" style={styles.ctaText}>
              {t('home.viewDetails')}
            </AppText>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
  },
  fallbackBackdrop: {
    backgroundColor: colors.surface,
  },
  topBar: {
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
  },
  actionsRow: {
    alignItems: 'center',
    gap: spacing.sm,
  },
  langButton: {
    paddingHorizontal: spacing.sm + 4,
    paddingVertical: spacing.xs + 2,
    borderRadius: radii.full,
    backgroundColor: 'rgba(25, 26, 31, 0.7)',
    borderWidth: 1,
    borderColor: colors.border,
  },
  langText: {
    color: colors.textPrimary,
    fontWeight: typography.weights.semiBold,
  },
  iconButton: {
    width: 38,
    height: 38,
    borderRadius: radii.full,
    backgroundColor: 'rgba(25, 26, 31, 0.7)',
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.lg,
    gap: spacing.xs + 2,
  },
  title: {
    color: colors.textPrimary,
  },
  metaRow: {
    alignItems: 'center',
    gap: 6,
  },
  ratingValue: {
    color: colors.textPrimary,
    fontWeight: typography.weights.bold,
  },
  ctaRow: {
    marginTop: spacing.xs,
  },
  primaryCta: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs + 2,
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm + 2,
    borderRadius: radii.full,
  },
  ctaText: {
    color: colors.textPrimary,
    fontWeight: typography.weights.bold,
  },
});
