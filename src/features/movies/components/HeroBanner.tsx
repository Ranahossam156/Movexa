import React, { useState } from 'react';
import { View, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Defs, LinearGradient, Stop, Rect } from 'react-native-svg';
import Ionicons from '@react-native-vector-icons/ionicons';
import { useTranslation } from 'react-i18next';
import { radii, spacing, typography } from '../../../core/theme';
import { AppText } from '../../../shared/components/AppText';
import { useRTL } from '../../../shared/hooks/useRTL';
import { useResponsive } from '../../../shared/hooks/useResponsive';
import { useTheme } from '../../../shared/hooks/useTheme';
import { getPosterUrl } from '../../../core/config/env';
import Logo from '../../../assets/images/logo.svg';
import { Movie } from '../types/movie.types';
import { useLocalizedNumber } from '../../../shared/hooks/useLocalizedNumber';

interface HeroBannerProps {
  movie: Movie;
  onPressMovie: (movieId: number) => void;
  onToggleLanguage: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  movie,
  onPressMovie,
  onToggleLanguage,
}) => {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const { flexDirection, textAlign } = useRTL();
  const { height, moderateScale } = useResponsive();
  const { colors } = useTheme();
  const { format } = useLocalizedNumber();
  const [imageError, setImageError] = useState(false);

  const bannerHeight = Math.min(Math.max(height * 0.48, 340), 460);
  const backdropUrl = getPosterUrl(
    movie.backdrop_path ?? movie.poster_path,
    'w780',
  );

  return (
    <View
      style={[
        styles.container,
        { height: bannerHeight, backgroundColor: colors.surface },
      ]}
    >
      {backdropUrl && !imageError ? (
        <Image
          source={{ uri: backdropUrl }}
          style={StyleSheet.absoluteFill}
          resizeMode="cover"
          onError={() => setImageError(true)}
        />
      ) : (
        <View
          style={[StyleSheet.absoluteFill, { backgroundColor: colors.surface }]}
        />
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

        <TouchableOpacity
          onPress={onToggleLanguage}
          style={[
            styles.langButton,
            { backgroundColor: colors.overlay, borderColor: colors.border },
          ]}
          activeOpacity={0.8}
        >
          <AppText variant="caption" style={styles.langText}>
            {t('common.switchLang')}
          </AppText>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <AppText variant="title" numberOfLines={2} style={{ textAlign }}>
          {movie.title}
        </AppText>

        <View style={[styles.metaRow, { flexDirection }]}>
          <Ionicons name="star" size={14} color={colors.primary} />
          <AppText variant="caption" style={styles.ratingValue}>
            {format(movie.vote_average, {
              minimumFractionDigits: 1,
              maximumFractionDigits: 1,
            })}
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
            style={[
              styles.primaryCta,
              { flexDirection, backgroundColor: colors.primary },
            ]}
          >
            <Ionicons
              name="play-circle"
              size={moderateScale(20)}
              color={colors.onPrimary}
            />
            <AppText
              variant="label"
              color={colors.onPrimary}
              style={styles.ctaText}
            >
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
  },
  topBar: {
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
  },
  langButton: {
    paddingHorizontal: spacing.sm + 4,
    paddingVertical: spacing.xs + 2,
    borderRadius: radii.full,
    borderWidth: 1,
  },
  langText: {
    fontWeight: typography.weights.semiBold,
  },
  content: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.lg,
    gap: spacing.xs + 2,
  },
  metaRow: {
    alignItems: 'center',
    gap: 6,
  },
  ratingValue: {
    fontWeight: typography.weights.bold,
  },
  ctaRow: {
    marginTop: spacing.xs,
  },
  primaryCta: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs + 2,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm + 2,
    borderRadius: radii.full,
  },
  ctaText: {
    fontWeight: typography.weights.bold,
  },
});
