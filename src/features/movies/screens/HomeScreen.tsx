import React, { useEffect, useCallback, useMemo } from 'react';
import {
  View,
  FlatList,
  ActivityIndicator,
  RefreshControl,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { colors, spacing, typography } from '../../../core/theme';
import { MainStackParamList } from '../../../app/navigation/types';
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

type NavigationProp = NativeStackNavigationProp<
  MainStackParamList,
  'MoviesList'
>;

export const HomeScreen: React.FC = () => {
  const { t, i18n } = useTranslation();
  const navigation = useNavigation<NavigationProp>();
  const insets = useSafeAreaInsets();
  const { textAlign, flexDirection } = useRTL();
  const { width } = useResponsive();
  const logout = useAuthStore(s => s.logout);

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

  const cardWidth = useMemo(() => (width - spacing.md * 3) / 2, [width]);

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
          onSearchPress={handleOpenSearch}
          onToggleLanguage={handleToggleLanguage}
          onLogout={logout}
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
    logout,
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
  }, [isLoadingMore, loadMoreError, handleLoadMore, t]);

  if (isLoading && movies.length === 0) {
    return (
      <View style={styles.centered}>
        <StatusBar barStyle="light-content" />
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (error && movies.length === 0) {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="light-content" />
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
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <FlatList
        data={movies}
        keyExtractor={item => String(item.id)}
        renderItem={renderItem}
        numColumns={2}
        columnWrapperStyle={[styles.columnWrapper, { flexDirection }]}
        contentContainerStyle={[
          styles.listContent,
          { paddingBottom: insets.bottom + spacing.lg },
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
    backgroundColor: colors.background,
  },
  centered: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  listContent: {
    flexGrow: 1,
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
    color: colors.textPrimary,
  },
  columnWrapper: {
    justifyContent: 'space-between',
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
