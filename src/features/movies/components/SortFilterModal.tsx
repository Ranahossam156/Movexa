import React, { useState, useEffect } from 'react';
import {
  View,
  Modal,
  ScrollView,
  TouchableOpacity,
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
import { Genre, MovieFilters, MovieSortOption } from '../types/movie.types';
import { DEFAULT_FILTERS } from '../hooks/useSearchMovies';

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

const SORT_OPTIONS: { value: MovieSortOption; labelKey: string }[] = [
  { value: 'popularity.desc', labelKey: 'search.popularity' },
  { value: 'primary_release_date.desc', labelKey: 'search.latestRelease' },
  { value: 'vote_average.desc', labelKey: 'search.topRated' },
];

const FilterChip: React.FC<{
  label: string;
  selected: boolean;
  onPress: () => void;
}> = ({ label, selected, onPress }) => {
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={[
        styles.chip,
        { borderColor: colors.primary },
        selected && { backgroundColor: colors.primary },
      ]}
    >
      <AppText
        variant="caption"
        color={selected ? '#FFFFFF' : colors.primary}
        style={styles.chipText}
      >
        {label}
      </AppText>
    </TouchableOpacity>
  );
};

export const SortFilterModal: React.FC<SortFilterModalProps> = ({
  visible,
  initialFilters,
  genres,
  onClose,
  onApply,
}) => {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const { flexDirection, textAlign } = useRTL();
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
          <View style={styles.section}>
            <AppText
              variant="label"
              style={[styles.sectionTitle, { textAlign }]}
            >
              {t('search.regions')}
            </AppText>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={[styles.chipsRow, { flexDirection }]}
            >
              {REGIONS.map(item => (
                <FilterChip
                  key={item.code ?? 'all'}
                  label={t(item.labelKey)}
                  selected={draft.region === item.code}
                  onPress={() =>
                    setDraft(prev => ({ ...prev, region: item.code }))
                  }
                />
              ))}
            </ScrollView>
          </View>

          {genres.length > 0 ? (
            <View style={styles.section}>
              <AppText
                variant="label"
                style={[styles.sectionTitle, { textAlign }]}
              >
                {t('search.genre')}
              </AppText>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={[styles.chipsRow, { flexDirection }]}
              >
                <FilterChip
                  label={t('search.allGenres')}
                  selected={draft.genreId === null}
                  onPress={() => setDraft(prev => ({ ...prev, genreId: null }))}
                />
                {genres.map(genre => (
                  <FilterChip
                    key={genre.id}
                    label={genre.name}
                    selected={draft.genreId === genre.id}
                    onPress={() =>
                      setDraft(prev => ({
                        ...prev,
                        genreId: prev.genreId === genre.id ? null : genre.id,
                      }))
                    }
                  />
                ))}
              </ScrollView>
            </View>
          ) : null}

          <View style={styles.section}>
            <AppText
              variant="label"
              style={[styles.sectionTitle, { textAlign }]}
            >
              {t('search.timePeriods')}
            </AppText>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={[styles.chipsRow, { flexDirection }]}
            >
              {YEARS.map(year => (
                <FilterChip
                  key={year ?? 'all'}
                  label={
                    year
                      ? format(year, { useGrouping: false })
                      : t('search.allPeriods')
                  }
                  selected={draft.year === year}
                  onPress={() => setDraft(prev => ({ ...prev, year }))}
                />
              ))}
            </ScrollView>
          </View>

          <View style={styles.section}>
            <AppText
              variant="label"
              style={[styles.sectionTitle, { textAlign }]}
            >
              {t('search.sort')}
            </AppText>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={[styles.chipsRow, { flexDirection }]}
            >
              {SORT_OPTIONS.map(option => (
                <FilterChip
                  key={option.value}
                  label={t(option.labelKey)}
                  selected={draft.sortBy === option.value}
                  onPress={() =>
                    setDraft(prev => ({ ...prev, sortBy: option.value }))
                  }
                />
              ))}
            </ScrollView>
          </View>
        </ScrollView>

        <View style={[styles.divider, { backgroundColor: colors.divider }]} />

        <View style={[styles.footer, { flexDirection }]}>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={handleReset}
            style={[styles.footerButton, { backgroundColor: colors.border }]}
          >
            <AppText variant="label" style={styles.footerText}>
              {t('search.reset')}
            </AppText>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={handleApply}
            style={[styles.footerButton, { backgroundColor: colors.primary }]}
          >
            <AppText variant="label" color="#FFFFFF" style={styles.footerText}>
              {t('search.apply')}
            </AppText>
          </TouchableOpacity>
        </View>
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
  section: {
    gap: spacing.sm + 4,
  },
  sectionTitle: {
    paddingHorizontal: spacing.md,
    fontSize: 16,
    fontWeight: typography.weights.bold,
  },
  chipsRow: {
    paddingHorizontal: spacing.md,
    gap: spacing.sm + 2,
  },
  chip: {
    paddingHorizontal: spacing.md + 2,
    paddingVertical: spacing.sm,
    borderRadius: radii.full,
    borderWidth: 1.5,
    backgroundColor: 'transparent',
  },
  chipText: {
    fontWeight: typography.weights.semiBold,
  },
  footer: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    gap: spacing.md,
  },
  footerButton: {
    flex: 1,
    height: 52,
    borderRadius: radii.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerText: {
    fontWeight: typography.weights.bold,
  },
});
