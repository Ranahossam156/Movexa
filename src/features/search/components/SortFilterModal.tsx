import React, { useState, useEffect } from 'react';
import {
  View,
  Modal,
  ScrollView,
  TouchableWithoutFeedback,
  StyleSheet,
} from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';

import { radii, spacing, typography } from '../../../core/theme';
import { AppText } from '../../../shared/components/AppText';
import { useRTL } from '../../../shared/hooks/useRTL';
import { useTheme } from '../../../shared/hooks/useTheme';
import { useLocalizedNumber } from '../../../shared/hooks/useLocalizedNumber';
import { DEFAULT_FILTERS } from '../hooks/useSearchMovies';
import {
  Genre,
  MovieFilters,
  MovieSortOption,
} from '../../movies/types/movie.types';
import { FilterSection } from './FilterSection';
import { FilterChip } from './FilterChip';
import { FilterFooter } from './FilterFooter';

interface SortFilterModalProps {
  visible: boolean;
  initialFilters: MovieFilters;
  genres: Genre[];
  onClose: () => void;
  onApply: (filters: MovieFilters) => void;
}

const REGIONS = [
  { code: null, labelKey: 'search.allRegions' },
  { code: 'US', labelKey: 'search.regionNames.US' },
  { code: 'GB', labelKey: 'search.regionNames.GB' },
  { code: 'KR', labelKey: 'search.regionNames.KR' },
  { code: 'JP', labelKey: 'search.regionNames.JP' },
  { code: 'EG', labelKey: 'search.regionNames.EG' },
  { code: 'FR', labelKey: 'search.regionNames.FR' },
];

const YEARS: (number | null)[] = [
  null,
  2026,
  2025,
  2024,
  2023,
  2022,
  2021,
  2020,
];

const SORT_OPTIONS: {
  value: MovieSortOption;
  labelKey: string;
}[] = [
  { value: 'popularity.desc', labelKey: 'search.popularity' },
  { value: 'primary_release_date.desc', labelKey: 'search.latestRelease' },
  { value: 'vote_average.desc', labelKey: 'search.topRated' },
];

export const SortFilterModal: React.FC<SortFilterModalProps> = ({
  visible,
  initialFilters,
  genres,
  onClose,
  onApply,
}) => {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const { isRTL } = useRTL();
  const { colors } = useTheme();
  const { format } = useLocalizedNumber();

  const [draft, setDraft] = useState<MovieFilters>(initialFilters);

  useEffect(() => {
    if (visible) {
      setDraft(initialFilters);
    }
  }, [visible, initialFilters]);

  const handleReset = () => {
    setDraft(DEFAULT_FILTERS);
  };

  const handleApply = () => {
    onApply(draft);
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.backdrop} />
      </TouchableWithoutFeedback>

      <View
        style={[
          styles.sheet,
          {
            backgroundColor: colors.surface,
            paddingBottom: Math.max(insets.bottom, spacing.md) + spacing.sm,
          },
        ]}
      >
        <View style={[styles.handle, { backgroundColor: colors.border }]} />

        <AppText variant="label" color={colors.primary} style={styles.header}>
          {t('search.sortAndFilter')}
        </AppText>

        <View style={[styles.divider, { backgroundColor: colors.divider }]} />

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <FilterSection title={t('search.regions')}>
            {REGIONS.map(item => (
              <FilterChip
                key={item.code ?? 'all'}
                label={t(item.labelKey)}
                selected={draft.region === item.code}
                isRTL={isRTL}
                onPress={() =>
                  setDraft(prev => ({
                    ...prev,
                    region: item.code,
                  }))
                }
              />
            ))}
          </FilterSection>

          {genres.length > 0 && (
            <FilterSection title={t('search.genre')}>
              <FilterChip
                label={t('search.allGenres')}
                selected={draft.genreId === null}
                isRTL={isRTL}
                onPress={() =>
                  setDraft(prev => ({
                    ...prev,
                    genreId: null,
                  }))
                }
              />

              {genres.map(genre => (
                <FilterChip
                  key={genre.id}
                  label={genre.name}
                  selected={draft.genreId === genre.id}
                  isRTL={isRTL}
                  onPress={() =>
                    setDraft(prev => ({
                      ...prev,
                      genreId: prev.genreId === genre.id ? null : genre.id,
                    }))
                  }
                />
              ))}
            </FilterSection>
          )}

          <FilterSection title={t('search.timePeriods')}>
            {YEARS.map(year => (
              <FilterChip
                key={year ?? 'all'}
                label={
                  year
                    ? format(year, { useGrouping: false })
                    : t('search.allPeriods')
                }
                selected={draft.year === year}
                isRTL={isRTL}
                onPress={() =>
                  setDraft(prev => ({
                    ...prev,
                    year,
                  }))
                }
              />
            ))}
          </FilterSection>

          <FilterSection title={t('search.sort')}>
            {SORT_OPTIONS.map(option => (
              <FilterChip
                key={option.value}
                label={t(option.labelKey)}
                selected={draft.sortBy === option.value}
                isRTL={isRTL}
                onPress={() =>
                  setDraft(prev => ({
                    ...prev,
                    sortBy: option.value,
                  }))
                }
              />
            ))}
          </FilterSection>
        </ScrollView>

        <View style={[styles.divider, { backgroundColor: colors.divider }]} />

        <FilterFooter
          onReset={handleReset}
          onApply={handleApply}
          resetLabel={t('search.reset')}
          applyLabel={t('search.apply')}
        />
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
  },
  sheet: {
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingTop: spacing.sm + 4,
    maxHeight: '82%',
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: radii.full,
    alignSelf: 'center',
    marginBottom: spacing.md,
  },
  header: {
    fontSize: 20,
    fontWeight: typography.weights.bold,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  divider: {
    height: 1,
    marginHorizontal: spacing.md,
  },
  scrollContent: {
    paddingVertical: spacing.md,
    gap: spacing.lg,
  },
});
