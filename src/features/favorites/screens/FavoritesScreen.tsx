import React, { useMemo, useCallback } from 'react';
import {
  View,
  FlatList,
  TouchableOpacity,
  RefreshControl,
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
import { spacing, typography } from '../../../core/theme';
import {
  MainStackParamList,
  MainTabParamList,
} from '../../../app/navigation/types';
import { useFavoritesStore } from '../store/useFavoritesStore';
import { FavoriteMovie } from '../types/favorite.types';
import { MovieCard } from '../../movies/components/MovieCard';
import { StateView } from '../../../shared/components/StateView';
import { AppText } from '../../../shared/components/AppText';
import { useRTL } from '../../../shared/hooks/useRTL';
import { useResponsive } from '../../../shared/hooks/useResponsive';
import { useTheme } from '../../../shared/hooks/useTheme';
import Logo from '../../../assets/images/logo.svg';

type NavigationProp = CompositeNavigationProp<
  BottomTabNavigationProp<MainTabParamList, 'Favorites'>,
  NativeStackNavigationProp<MainStackParamList>
>;

export const FavoritesScreen: React.FC = () => {
  const { t } = useTranslation();
  const navigation = useNavigation<NavigationProp>();
  const insets = useSafeAreaInsets();
  const { flexDirection } = useRTL();
  const { width } = useResponsive();
  const { colors } = useTheme();

  const favoritesMap = useFavoritesStore(s => s.favorites);
  const isSyncing = useFavoritesStore(s => s.isSyncing);
  const isOffline = useFavoritesStore(s => s.isOffline);
  const activeUserId = useFavoritesStore(s => s.activeUserId);
  const hydrateAndSync = useFavoritesStore(s => s.hydrateAndSync);

  const favoriteList = useMemo(
    () => Object.values(favoritesMap).sort((a, b) => b.addedAt - a.addedAt),
    [favoritesMap],
  );

  const { moderateScale, gridColumns, getCardWidth } = useResponsive();
  const cardWidth = useMemo(() => getCardWidth(spacing.md), [getCardWidth]);
  const handleOpenDetails = useCallback(
    (movieId: number) => {
      navigation.navigate('MovieDetails', { movieId });
    },
    [navigation],
  );

  const handleRefresh = useCallback(() => {
    if (activeUserId) {
      hydrateAndSync(activeUserId);
    }
  }, [activeUserId, hydrateAndSync]);

  const renderItem = useCallback(
    ({ item }: { item: FavoriteMovie }) => (
      <MovieCard
        movie={item}
        cardWidth={cardWidth}
        onPress={handleOpenDetails}
      />
    ),
    [cardWidth, handleOpenDetails],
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
      <View style={[styles.header, { flexDirection }]}>
        <View style={[styles.brandRow, { flexDirection }]}>
          <Logo width={moderateScale(28)} height={moderateScale(28)} />
          <AppText variant="title" style={styles.headerTitle}>
            {t('favorites.title')}
          </AppText>
        </View>
      </View>

      {isOffline ? (
        <View
          style={[
            styles.offlineBanner,
            { flexDirection, backgroundColor: colors.surface },
          ]}
        >
          <Ionicons
            name="cloud-offline-outline"
            size={16}
            color={colors.textSecondary}
          />
          <AppText variant="caption" color={colors.textSecondary}>
            {t('favorites.offlineBanner')}
          </AppText>
        </View>
      ) : null}

      <FlatList
        key={gridColumns}
        data={favoriteList}
        keyExtractor={item => String(item.id)}
        renderItem={renderItem}
        numColumns={gridColumns}
        columnWrapperStyle={[styles.columnWrapper, { flexDirection }]}
        contentContainerStyle={[
          styles.listContent,
          favoriteList.length === 0 && styles.emptyContent,
        ]}
        ListEmptyComponent={
          <StateView
            icon="bookmark-outline"
            title={t('favorites.emptyTitle')}
            subtitle={t('favorites.emptySubtitle')}
          />
        }
        refreshControl={
          <RefreshControl
            refreshing={isSyncing}
            onRefresh={handleRefresh}
            tintColor={colors.primary}
            colors={[colors.primary]}
            progressBackgroundColor={colors.surface}
          />
        }
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
  },
  brandRow: {
    alignItems: 'center',
    gap: spacing.sm + 4,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: typography.weights.bold,
  },
  searchBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  offlineBanner: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs + 2,
    paddingVertical: spacing.xs + 2,
    marginHorizontal: spacing.md,
    marginBottom: spacing.md,
    borderRadius: 10,
  },
  listContent: {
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
});
