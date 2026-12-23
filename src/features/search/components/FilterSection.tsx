import React, { ReactNode } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { AppText } from '../../../shared/components/AppText';
import { spacing, typography } from '../../../core/theme';
import { useRTL } from '../../../shared/hooks/useRTL';

interface FilterSectionProps {
  title: string;
  children: ReactNode;
}

export const FilterSection: React.FC<FilterSectionProps> = ({
  title,
  children,
}) => {
  const { isRTL, textAlign } = useRTL();

  return (
    <View style={styles.section}>
      <AppText variant="label" style={[styles.title, { textAlign }]}>
        {title}
      </AppText>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={isRTL && styles.rtlFlip}
        contentContainerStyle={styles.chipsRow}
      >
        {children}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    gap: spacing.sm + 4,
  },
  title: {
    paddingHorizontal: spacing.md,
    fontSize: 16,
    fontWeight: typography.weights.bold,
  },
  chipsRow: {
    paddingHorizontal: spacing.md,
    gap: spacing.sm + 2,
  },
  rtlFlip: {
    transform: [{ scaleX: -1 }],
  },
});
