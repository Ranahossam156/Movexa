import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useLocalizedNumber } from '../../../shared/hooks/useLocalizedNumber';
import Ionicons from '@react-native-vector-icons/ionicons';
import { useTranslation } from 'react-i18next';
import { useRTL } from '../../../shared/hooks/useRTL';
import { spacing, typography } from '../../../core/theme';
import { AppText } from '../../../shared/components/AppText';
import { useTheme } from '../../../shared/hooks/useTheme';

interface MovieMetaRowProps {
  rating: number;
  releaseDate: string;
  runtime: number | null;
  languageCode: string;
}

export const MovieMetaRow: React.FC<MovieMetaRowProps> = ({
  rating,
  releaseDate,
  runtime,
  languageCode,
}) => {
  const { t } = useTranslation();
  const { flexDirection } = useRTL();
  const { format } = useLocalizedNumber();
  const { colors } = useTheme();

  return (
    <View style={[styles.row, { flexDirection }]}>
      <View style={[styles.ratingGroup, { flexDirection }]}>
        <Ionicons name="star" size={16} color={colors.primary} />
        <AppText variant="caption" color={colors.primary} style={styles.rating}>
          {format(rating, {
            minimumFractionDigits: 1,
            maximumFractionDigits: 1,
          })}{' '}
        </AppText>
      </View>

      {releaseDate ? (
        <AppText variant="caption" style={styles.releaseDate}>
          {releaseDate.replace(/\d/g, digit =>
            format(Number(digit), { useGrouping: false }),
          )}
        </AppText>
      ) : null}

      {runtime ? (
        <View style={[styles.pill, { borderColor: colors.primary }]}>
          <AppText
            variant="caption"
            color={colors.primary}
            style={styles.pillText}
          >
            {t('details.minutes', {
              count: format(runtime, { useGrouping: false }),
              interpolation: { escapeValue: false },
            })}{' '}
          </AppText>
        </View>
      ) : null}

      {languageCode ? (
        <View style={[styles.pill, { borderColor: colors.primary }]}>
          <AppText
            variant="caption"
            color={colors.primary}
            style={styles.pillText}
          >
            {languageCode.toUpperCase()}
          </AppText>
        </View>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: spacing.sm + 2,
  },
  ratingGroup: {
    alignItems: 'center',
    gap: 5,
  },
  rating: {
    fontWeight: typography.weights.bold,
  },
  releaseDate: {
    fontWeight: typography.weights.semiBold,
  },
  pill: {
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
  },
  pillText: {
    fontSize: 11,
    fontWeight: typography.weights.semiBold,
  },
});
