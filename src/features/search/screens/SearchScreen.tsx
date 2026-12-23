import React, { useState, useMemo, useCallback } from 'react';
import {
  View,
  TextInput,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import {
  useNavigation,
  CompositeNavigationProp,
} from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from '@react-native-vector-icons/ionicons';
import { useTranslation } from 'react-i18next';
import { radii, spacing, typography } from '../../../core/theme';
import {
  MainStackParamList,
  MainTabParamList,
} from '../../../app/navigation/types';
import { MovieCard } from '../../movies/components/MovieCard';
import { SortFilterModal } from '../components/SortFilterModal';
import { StateView } from '../../../shared/components/StateView';
import { AppText } from '../../../shared/components/AppText';
import { useRTL } from '../../../shared/hooks/useRTL';
import { useResponsive } from '../../../shared/hooks/useResponsive';
import { useTheme } from '../../../shared/hooks/useTheme';
import { Movie } from '../../movies/types/movie.types';
import { TopSearchRow } from '../components/TopSearchRow';
import { useSearchMovies } from '../hooks/useSearchMovies';

type NavigationProp = CompositeNavigationProp<
  BottomTabNavigationProp<MainTabParamList, 'Search'>,
  NativeStackNavigationProp<MainStackParamList>
>;

export const SearchScreen: React.FC = () => {
  const { t } = useTranslation();
  const navigation = useNavigation<NavigationProp>();
  const insets = useSafeAreaInsets();
  const { flexDirection, textAlign, writingDirection } = useRTL();
  const { colors } = useTheme();

  const [isFocused, setIsFocused] = useState(false);
  const [filterVisible, setFilterVisible] = useState(false);

  const {
    query,
    setQuery,
    filters,
    genres,
    movies,
    isLoading,
    isSearching,
    isLoadingMore,
    error,
    hasActiveFilters,
    loadMore,
    applyFilters,
    retry,
  } = useSearchMovies();

  const { moderateScale, gridColumns, getCardWidth } = useResponsive();
  const cardWidth = useMemo(() => getCardWidth(spacing.md), [getCardWidth]);
  const showTopSearches =
    isFocused && query.trim().length === 0 && !hasActiveFilters;

  const handleOpenDetails = useCallback(
    (movieId: number) => {
      navigation.navigate('MovieDetails', { movieId });
    },
    [navigation],
  );

  const renderGridItem = useCallback(
    ({ item }: { item: Movie }) => (
      <MovieCard
        movie={item}
        cardWidth={cardWidth}
        onPress={handleOpenDetails}
      />
    ),
    [cardWidth, handleOpenDetails],
  );

  const renderTopSearchItem = useCallback(
    ({ item }: { item: Movie }) => (
      <TopSearchRow movie={item} onPress={handleOpenDetails} />
    ),
    [handleOpenDetails],
  );

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.background,
          paddingTop: insets.top + spacing.sm,
        },
      ]}
    >
      <View style={[styles.headerRow, { flexDirection }]}>
        <View
          style={[
            styles.searchBox,
            {
              flexDirection,
              backgroundColor: isFocused
                ? colors.surfaceFocused
                : colors.surface,
              borderColor: isFocused ? colors.borderFocused : 'transparent',
            },
          ]}
        >
          <Ionicons
            name="search"
            size={moderateScale(18)}
            color={isFocused ? colors.primary : colors.textSecondary}
          />
          <TextInput
            key={writingDirection}
            value={query}
            onChangeText={setQuery}
            placeholder={t('search.placeholder')}
            placeholderTextColor={colors.textSecondary}
            selectionColor={colors.primary}
            returnKeyType="search"
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            style={[
              styles.input,
              {
                color: colors.textPrimary,
                textAlign,
                writingDirection,
                fontSize: moderateScale(typography.sizes.label),
              },
            ]}
          />
          {query.length > 0 ? (
            <TouchableOpacity onPress={() => setQuery('')} hitSlop={8}>
              <Ionicons
                name="close-circle"
                size={moderateScale(18)}
                color={colors.textSecondary}
              />
            </TouchableOpacity>
          ) : null}
        </View>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => setFilterVisible(true)}
          style={[
            styles.filterButton,
            { backgroundColor: colors.surfaceFocused },
            hasActiveFilters && {
              borderWidth: 1,
              borderColor: colors.primary,
            },
          ]}
        >
          <Ionicons
            name="options-outline"
            size={moderateScale(22)}
            color={colors.primary}
          />
          {hasActiveFilters ? (
            <View
              style={[styles.activeDot, { backgroundColor: colors.primary }]}
            />
          ) : null}
        </TouchableOpacity>
      </View>

      {isLoading && movies.length === 0 ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      ) : error && movies.length === 0 ? (
        <StateView
          icon="cloud-offline-outline"
          title={t('search.errorTitle')}
          subtitle={t('search.errorSubtitle')}
          actionLabel={t('search.retry')}
          onActionPress={retry}
        />
      ) : showTopSearches ? (
        <FlatList
          key="top-searches"
          data={movies}
          keyExtractor={item => String(item.id)}
          renderItem={renderTopSearchItem}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.topSearchesContent}
          ListHeaderComponent={
            <AppText
              variant="label"
              style={[styles.sectionTitle, { textAlign }]}
            >
              {t('search.topSearches')}
            </AppText>
          }
          showsVerticalScrollIndicator={false}
        />
      ) : isSearching ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      ) : (
        <FlatList
          key={`grid-results-${gridColumns}`}
          data={movies}
          keyExtractor={item => String(item.id)}
          renderItem={renderGridItem}
          numColumns={gridColumns}
          keyboardShouldPersistTaps="handled"
          columnWrapperStyle={[styles.columnWrapper, { flexDirection }]}
          contentContainerStyle={[
            styles.gridContent,
            movies.length === 0 && styles.emptyContent,
          ]}
          ListEmptyComponent={
            <StateView
              icon="search-outline"
              title={t('search.emptyTitle')}
              subtitle={t('search.emptySubtitle')}
            />
          }
          ListFooterComponent={
            isLoadingMore ? (
              <View style={styles.footerLoader}>
                <ActivityIndicator size="small" color={colors.primary} />
              </View>
            ) : undefined
          }
          onEndReached={loadMore}
          onEndReachedThreshold={0.4}
          showsVerticalScrollIndicator={false}
        />
      )}

      <SortFilterModal
        visible={filterVisible}
        initialFilters={filters}
        genres={genres}
        onClose={() => setFilterVisible(false)}
        onApply={applyFilters}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerRow: {
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    marginBottom: spacing.md,
    gap: spacing.sm + 2,
  },
  searchBox: {
    flex: 1,
    height: 52,
    borderRadius: radii.md,
    borderWidth: 1,
    paddingHorizontal: spacing.md - 2,
    alignItems: 'center',
    gap: spacing.sm + 2,
  },
  input: {
    flex: 1,
    fontWeight: typography.weights.medium,
  },
  filterButton: {
    width: 52,
    height: 52,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeDot: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: radii.full,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topSearchesContent: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.lg,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: typography.weights.bold,
    marginBottom: spacing.md,
  },
  gridContent: {
    flexGrow: 1,
    paddingBottom: spacing.lg,
  },
  emptyContent: {
    justifyContent: 'center',
  },
  columnWrapper: {
    gap: spacing.md,
    paddingHorizontal: spacing.md,
  },
  footerLoader: {
    paddingVertical: spacing.lg,
    alignItems: 'center',
  },
});
