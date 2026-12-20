import React, { useState } from 'react';
import {
  View,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
  StatusBar,
  StyleSheet,
} from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { colors, spacing, typography } from '../../../core/theme';
import { MainStackParamList } from '../../../app/navigation/types';
import { StateView } from '../../../shared/components/StateView';
import { AppText } from '../../../shared/components/AppText';
import { useRTL } from '../../../shared/hooks/useRTL';
import { useMovieDetails } from '../../../shared/hooks/useMovieDetails';
import { MovieImageCarousel } from '../components/MovieImageCarousel';
import { MovieMetaRow } from '../components/MovieMetaRow';
import { CastSection } from '../components/CastSection';
type DetailsRouteProp = RouteProp<MainStackParamList, 'MovieDetails'>;

export const MovieDetailsScreen: React.FC = () => {
  const { t } = useTranslation();
  const navigation = useNavigation();
  const route = useRoute<DetailsRouteProp>();
  const insets = useSafeAreaInsets();
  const { textAlign, flexDirection } = useRTL();

  const { movie, images, cast, isLoading, error, retry } = useMovieDetails(
    route.params.movieId,
  );
  const [expanded, setExpanded] = useState(false);

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <StatusBar barStyle="light-content" />
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (error || !movie) {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="light-content" />
        <StateView
          icon="cloud-offline-outline"
          title={t('details.errorTitle')}
          subtitle={t('details.errorSubtitle')}
          actionLabel={t('details.retry')}
          onActionPress={retry}
        />
      </View>
    );
  }

  const genreNames = movie.genres.map(g => g.name).join(', ');
  const description = movie.overview?.trim() || t('details.noDescription');
  const shouldShowToggle = description.length > 160;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + spacing.xl }}
      >
        <MovieImageCarousel
          imagePaths={images}
          onBackPress={() => navigation.goBack()}
        />

        <View style={styles.body}>
          <AppText variant="title" style={[styles.title, { textAlign }]}>
            {movie.title}
          </AppText>

          <MovieMetaRow
            rating={movie.vote_average}
            releaseDate={movie.release_date}
            runtime={movie.runtime}
            languageCode={movie.original_language}
          />

          {genreNames ? (
            <AppText
              variant="caption"
              color={colors.textSecondary}
              style={[styles.genres, { textAlign }]}
            >
              <AppText variant="caption" style={styles.genreLabel}>
                {t('details.genre')}:{' '}
              </AppText>
              {genreNames}
            </AppText>
          ) : null}
          <CastSection cast={cast} />
          <View style={styles.descriptionBlock}>
            <AppText
              variant="body"
              color={colors.textPrimary}
              numberOfLines={expanded ? undefined : 4}
              style={[styles.description, { textAlign }]}
            >
              {description}
            </AppText>

            {shouldShowToggle ? (
              <TouchableOpacity
                onPress={() => setExpanded(prev => !prev)}
                style={[styles.toggleRow, { flexDirection }]}
                activeOpacity={0.75}
              >
                <AppText
                  variant="caption"
                  color={colors.primary}
                  style={styles.toggleText}
                >
                  {expanded ? t('details.viewLess') : t('details.viewMore')}
                </AppText>
              </TouchableOpacity>
            ) : null}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  centered: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    gap: spacing.md,
  },
  title: {
    color: colors.textPrimary,
  },
  genres: {
    lineHeight: 20,
  },
  genreLabel: {
    color: colors.textPrimary,
    fontWeight: typography.weights.semiBold,
  },
  descriptionBlock: {
    gap: spacing.xs + 2,
  },
  description: {
    lineHeight: 22,
    color: colors.textSecondary,
  },
  toggleRow: {
    alignItems: 'center',
  },
  toggleText: {
    fontWeight: typography.weights.semiBold,
  },
});
