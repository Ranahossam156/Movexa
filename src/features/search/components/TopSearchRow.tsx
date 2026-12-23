import React, { useState } from 'react';
import { View, Image, TouchableOpacity, StyleSheet } from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';
import { radii, spacing, typography } from '../../../core/theme';
import { AppText } from '../../../shared/components/AppText';
import { getPosterUrl } from '../../../core/config/env';
import { useRTL } from '../../../shared/hooks/useRTL';
import { useTheme } from '../../../shared/hooks/useTheme';
import { Movie } from '../../movies/types/movie.types';

interface TopSearchRowProps {
  movie: Movie;
  onPress: (movieId: number) => void;
}

export const TopSearchRow: React.FC<TopSearchRowProps> = React.memo(
  ({ movie, onPress }) => {
    const { flexDirection, textAlign } = useRTL();
    const { colors } = useTheme();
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
        <View
          style={[styles.thumbWrapper, { backgroundColor: colors.surface }]}
        >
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
          <View
            style={[
              styles.playOverlay,
              { backgroundColor: colors.mediaOverlay },
            ]}
          >
            <Ionicons name="play-circle" size={28} color={colors.onPrimary} />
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
    alignItems: 'center',
    justifyContent: 'center',
  },
  thumb: {
    width: '100%',
    height: '100%',
  },
  playOverlay: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    flex: 1,
    fontWeight: typography.weights.bold,
  },
});
