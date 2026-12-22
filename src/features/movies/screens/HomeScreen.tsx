import React, { useEffect, useCallback, useMemo } from 'react';
import {
  View,
  FlatList,
  ActivityIndicator,
  RefreshControl,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import {
  useNavigation,
  CompositeNavigationProp,
} from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import { spacing, typography } from '../../../core/theme';
import {
  MainStackParamList,
  MainTabParamList,
} from '../../../app/navigation/types';
import { changeAppLanguage } from '../../../core/i18n';
import { useAuthStore } from '../../auth/store/useAuthStore';
import { useMoviesStore } from '../store/useMoviesStore';
import { Movie } from '../types/movie.types';
import { HeroBanner } from '../components/HeroBanner';
import { MovieCard } from '../components/MovieCard';
import { StateView } from '../../../shared/components/StateView';
import { AppText } from '../../../shared/components/AppText';
import { useRTL } from '../../../shared/hooks/useRTL';
import { useResponsive } from '../../../shared/hooks/useResponsive';
import { useTheme } from '../../../shared/hooks/useTheme';

type NavigationProp = CompositeNavigationProp<
  BottomTabNavigationProp<MainTabParamList, 'Home'>,
  NativeStackNavigationProp<MainStackParamList>
>;

export const HomeScreen: React.FC = () => {
  const { t, i18n } = useTranslation();
  const navigation = useNavigation<NavigationProp>();
  const { textAlign, flexDirection } = useRTL();
  const { width } = useResponsive();
  const { colors } = useTheme();

  const {
    movies,
    isLoading,
    isRefreshing,
    isLoadingMore,
    error,
    loadMoreError,
    fetchMovies,
    refreshMovies,
    loadMoreMovies,
  } = useMoviesStore();

  useEffect(() => {
    fetchMovies(i18n.language);
  }, [fetchMovies, i18n.language]);

  const { gridColumns, getCardWidth } = useResponsive();
  const cardWidth = useMemo(() => getCardWidth(spacing.md), [getCardWidth]);
  const handleOpenDetails = useCallback(
    (movieId: number) => {
      navigation.navigate('MovieDetails', { movieId });
    },
    [navigation],
  );

  const handleOpenSearch = useCallback(() => {
    navigation.navigate('Search');
  }, [navigation]);

  const handleToggleLanguage = useCallback(async () => {
    const nextLang = i18n.language === 'ar' ? 'en' : 'ar';
    await changeAppLanguage(nextLang);
  }, [i18n.language]);

  const handleRefresh = useCallback(() => {
    refreshMovies(i18n.language);
  }, [refreshMovies, i18n.language]);

  const handleLoadMore = useCallback(() => {
    loadMoreMovies(i18n.language);
  }, [loadMoreMovies, i18n.language]);

  const featuredMovie = movies[0];

  const renderHeader = useCallback(() => {
    if (!featuredMovie) {
      return null;
    }
    return (
      <View>
        <HeroBanner
          movie={featuredMovie}
          onPressMovie={handleOpenDetails}
          onToggleLanguage={handleToggleLanguage}
        />
        <View style={styles.sectionHeader}>
          <AppText variant="label" style={[styles.sectionTitle, { textAlign }]}>
            {t('home.popularMovies')}
          </AppText>
        </View>
      </View>
    );
  }, [
    featuredMovie,
    handleOpenDetails,
    handleOpenSearch,
    handleToggleLanguage,
    textAlign,
    t,
  ]);

  const renderItem = useCallback(
    ({ item }: { item: Movie }) => (
      <MovieCard
        movie={item}
        cardWidth={cardWidth}
        onPress={handleOpenDetails}
      />
    ),
    [cardWidth, handleOpenDetails],
  );

  const renderFooter = useCallback(() => {
    if (isLoadingMore) {
      return (
        <View style={styles.footerLoader}>
          <ActivityIndicator size="small" color={colors.primary} />
        </View>
      );
    }

    if (loadMoreError) {
      return (
        <TouchableOpacity
          onPress={handleLoadMore}
          style={styles.footerError}
          activeOpacity={0.8}
        >
          <AppText variant="caption" color={colors.primary}>
            {t('home.loadingMoreError')}
          </AppText>
        </TouchableOpacity>
      );
    }

    return null;
  }, [isLoadingMore, loadMoreError, handleLoadMore, t, colors.primary]);

  if (isLoading && movies.length === 0) {
    return (
      <View style={[styles.centered, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (error && movies.length === 0) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <StateView
          icon="cloud-offline-outline"
          title={t('home.errorTitle')}
          subtitle={t('home.errorSubtitle')}
          actionLabel={t('home.retry')}
          onActionPress={() => fetchMovies(i18n.language)}
        />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        key={gridColumns}
        data={movies}
        keyExtractor={item => String(item.id)}
        renderItem={renderItem}
        numColumns={gridColumns}
        columnWrapperStyle={[styles.columnWrapper, { flexDirection }]}
        contentContainerStyle={[
          styles.listContent,
          movies.length === 0 && styles.emptyListContent,
        ]}
        ListHeaderComponent={renderHeader}
        ListFooterComponent={renderFooter}
        ListEmptyComponent={
          !isLoading ? (
            <StateView
              icon="film-outline"
              title={t('home.noMoviesTitle')}
              subtitle={t('home.noMoviesSubtitle')}
              actionLabel={t('home.retry')}
              onActionPress={handleRefresh}
            />
          ) : undefined
        }
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={handleRefresh}
            tintColor={colors.primary}
            colors={[colors.primary]}
            progressBackgroundColor={colors.surface}
          />
        }
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.4}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  listContent: {
    flexGrow: 1,
    paddingBottom: spacing.lg,
  },
  emptyListContent: {
    justifyContent: 'center',
  },
  sectionHeader: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: typography.weights.bold,
  },
  columnWrapper: {
    gap: spacing.md,
    paddingHorizontal: spacing.md,
  },
  footerLoader: {
    paddingVertical: spacing.lg,
    alignItems: 'center',
  },
  footerError: {
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
});
