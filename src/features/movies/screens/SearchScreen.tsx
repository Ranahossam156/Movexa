import React, { useState, useMemo, useCallback } from 'react';
import {
  View,
  TextInput,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  StatusBar,
  StyleSheet,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from '@react-native-vector-icons/ionicons';
import { useTranslation } from 'react-i18next';
import { colors, radii, spacing, typography } from '../../../core/theme';
import { MainStackParamList } from '../../../app/navigation/types';
import { useSearchMovies } from '../hooks/useSearchMovies';
import { MovieCard } from '../components/MovieCard';
import { SortFilterModal } from '../components/SortFilterModal';
import { StateView } from '../../../shared/components/StateView';
import { AppText } from '../../../shared/components/AppText';
import { useRTL } from '../../../shared/hooks/useRTL';
import { useResponsive } from '../../../shared/hooks/useResponsive';
import { Movie } from '../types/movie.types';
import { TopSearchRow } from '../components/ TopSearchRow';

type NavigationProp = NativeStackNavigationProp<MainStackParamList, 'Search'>;

export const SearchScreen: React.FC = () => {
  const { t } = useTranslation();
  const navigation = useNavigation<NavigationProp>();
  const insets = useSafeAreaInsets();
  const { isRTL, flexDirection, textAlign, writingDirection } = useRTL();
  const { width, moderateScale } = useResponsive();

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

  const cardWidth = useMemo(() => (width - spacing.md * 3) / 2, [width]);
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
    <View style={[styles.container, { paddingTop: insets.top + spacing.sm }]}>
      <StatusBar barStyle="light-content" />

      {/* Search Header */}
      <View style={[styles.headerRow, { flexDirection }]}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
          hitSlop={8}
        >
          <Ionicons
            name={isRTL ? 'arrow-forward' : 'arrow-back'}
            size={moderateScale(22)}
            color={colors.textPrimary}
          />
        </TouchableOpacity>

        <View
          style={[
            styles.searchBox,
            { flexDirection },
            isFocused && styles.searchBoxFocused,
          ]}
        >
          <Ionicons
            name="search"
            size={moderateScale(18)}
            color={isFocused ? colors.primary : colors.textSecondary}
          />
          <TextInput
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
            hasActiveFilters && styles.filterButtonActive,
          ]}
        >
          <Ionicons
            name="options-outline"
            size={moderateScale(22)}
            color={colors.primary}
          />
          {hasActiveFilters ? <View style={styles.activeDot} /> : null}
        </TouchableOpacity>
      </View>

      {/* Body */}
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
          contentContainerStyle={[
            styles.topSearchesContent,
            { paddingBottom: insets.bottom + spacing.lg },
          ]}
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
          key="grid-results"
          data={movies}
          keyExtractor={item => String(item.id)}
          renderItem={renderGridItem}
          numColumns={2}
          keyboardShouldPersistTaps="handled"
          columnWrapperStyle={styles.columnWrapper}
          contentContainerStyle={[
            styles.gridContent,
            { paddingBottom: insets.bottom + spacing.lg },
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
    backgroundColor: colors.background,
  },
  headerRow: {
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    marginBottom: spacing.md,
    gap: spacing.sm + 2,
  },
  backButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchBox: {
    flex: 1,
    height: 52,
    borderRadius: radii.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: 'transparent',
    paddingHorizontal: spacing.md - 2,
    alignItems: 'center',
    gap: spacing.sm + 2,
  },
  searchBoxFocused: {
    backgroundColor: colors.surfaceFocused,
    borderColor: colors.borderFocused,
  },
  input: {
    flex: 1,
    color: colors.textPrimary,
    fontWeight: typography.weights.medium,
  },
  filterButton: {
    width: 52,
    height: 52,
    borderRadius: radii.md,
    backgroundColor: colors.surfaceFocused,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterButtonActive: {
    borderWidth: 1,
    borderColor: colors.primary,
  },
  activeDot: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: radii.full,
    backgroundColor: colors.primary,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topSearchesContent: {
    paddingHorizontal: spacing.md,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: typography.weights.bold,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  gridContent: {
    flexGrow: 1,
  },
  emptyContent: {
    justifyContent: 'center',
  },
  columnWrapper: {
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
  },
  footerLoader: {
    paddingVertical: spacing.lg,
    alignItems: 'center',
  },
});
