import React, { useState } from 'react';
import { View, Image, TouchableOpacity, StyleSheet } from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';
import { radii, spacing, typography } from '../../../core/theme';
import { AppText } from '../../../shared/components/AppText';
import { useRTL } from '../../../shared/hooks/useRTL';
import { useResponsive } from '../../../shared/hooks/useResponsive';
import { getPosterUrl } from '../../../core/config/env';
import { Movie } from '../types/movie.types';
import { useLocalizedNumber } from '../../../shared/hooks/useLocalizedNumber';
import { useFavoriteToggle } from '../../favorites/hooks/useFavoriteToggle';
import { useTheme } from '../../../shared/hooks/useTheme';

interface MovieCardProps {
  movie: Movie;
  cardWidth: number;
  onPress: (movieId: number) => void;
}

export const MovieCard: React.FC<MovieCardProps> = React.memo(
  ({ movie, cardWidth, onPress }) => {
    const { isRTL, textAlign } = useRTL();
    const { moderateScale } = useResponsive();
    const { format } = useLocalizedNumber();
    const { isFavorite, toggleFavoriteFromCard } = useFavoriteToggle();
    const { colors } = useTheme();
    const [imageError, setImageError] = useState(false);

    const favorited = isFavorite(movie.id);
    const posterUrl = getPosterUrl(movie.poster_path, 'w342');
    const posterHeight = Math.round(cardWidth * 1.48);

    const rating = format(movie.vote_average, {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
    });

    return (
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={() => onPress(movie.id)}
        style={[styles.container, { width: cardWidth }]}
      >
        <View
          style={[
            styles.posterWrapper,
            { height: posterHeight, backgroundColor: colors.surface },
          ]}
        >
          {posterUrl && !imageError ? (
            <Image
              source={{ uri: posterUrl }}
              style={styles.poster}
              resizeMode="cover"
              onError={() => setImageError(true)}
            />
          ) : (
            <View
              style={[
                styles.fallbackPoster,
                { backgroundColor: colors.surface },
              ]}
            >
              <Ionicons
                name="film-outline"
                size={moderateScale(36)}
                color={colors.textSecondary}
              />
            </View>
          )}

          <View
            style={[
              styles.ratingBadge,
              { backgroundColor: colors.primary },
              isRTL ? styles.badgeRight : styles.badgeLeft,
            ]}
          >
            <AppText
              variant="caption"
              color={colors.onPrimary}
              style={styles.ratingText}
            >
              {rating}
            </AppText>
          </View>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => toggleFavoriteFromCard(movie)}
            hitSlop={8}
            style={[
              styles.favButton,
              isRTL ? styles.badgeLeft : styles.badgeRight,
              { backgroundColor: colors.overlay },
            ]}
          >
            <Ionicons
              name={favorited ? 'bookmark' : 'bookmark-outline'}
              size={18}
              color={favorited ? colors.primary : colors.textPrimary}
            />
          </TouchableOpacity>
        </View>

        <AppText
          variant="body"
          numberOfLines={2}
          style={[styles.title, { textAlign }]}
        >
          {movie.title}
        </AppText>
      </TouchableOpacity>
    );
  },
);

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
  },
  posterWrapper: {
    width: '100%',
    borderRadius: radii.md,
    overflow: 'hidden',
  },
  poster: {
    width: '100%',
    height: '100%',
  },
  fallbackPoster: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ratingBadge: {
    position: 'absolute',
    top: spacing.sm + 2,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs,
    borderRadius: 8,
  },
  badgeLeft: {
    left: spacing.sm + 2,
  },
  badgeRight: {
    right: spacing.sm + 2,
  },
  ratingText: {
    fontWeight: typography.weights.bold,
    fontSize: 12,
  },
  title: {
    marginTop: spacing.sm,
    fontWeight: typography.weights.semiBold,
  },
  favButton: {
    position: 'absolute',
    top: spacing.sm + 2,
    width: 32,
    height: 32,
    borderRadius: radii.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
