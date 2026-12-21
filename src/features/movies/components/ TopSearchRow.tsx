import React, { useState } from 'react';
import { View, Image, TouchableOpacity, StyleSheet } from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';
import { colors, radii, spacing, typography } from '../../../core/theme';
import { AppText } from '../../../shared/components/AppText';
import { getPosterUrl } from '../../../core/config/env';
import { useRTL } from '../../../shared/hooks/useRTL';
import { Movie } from '../types/movie.types';

interface TopSearchRowProps {
  movie: Movie;
  onPress: (movieId: number) => void;
}

export const TopSearchRow: React.FC<TopSearchRowProps> = React.memo(
  ({ movie, onPress }) => {
    const { flexDirection, textAlign } = useRTL();
    const [failed, setFailed] = useState(false);

    const thumbUrl = getPosterUrl(
      movie.backdrop_path ?? movie.poster_path,
      'w342',
    );

    return (
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => onPress(movie.id)}
        style={[styles.row, { flexDirection }]}
      >
        <View style={styles.thumbWrapper}>
          {thumbUrl && !failed ? (
            <Image
              source={{ uri: thumbUrl }}
              style={styles.thumb}
              resizeMode="cover"
              onError={() => setFailed(true)}
            />
          ) : (
            <Ionicons
              name="film-outline"
              size={28}
              color={colors.textSecondary}
            />
          )}
          <View style={styles.playOverlay}>
            <Ionicons name="play-circle" size={28} color={colors.textPrimary} />
          </View>
        </View>

        <AppText
          variant="label"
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
  row: {
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  thumbWrapper: {
    width: 140,
    height: 92,
    borderRadius: radii.md - 4,
    overflow: 'hidden',
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  thumb: {
    width: '100%',
    height: '100%',
  },
  playOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0, 0, 0, 0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    flex: 1,
    color: colors.textPrimary,
    fontWeight: typography.weights.bold,
  },
});
