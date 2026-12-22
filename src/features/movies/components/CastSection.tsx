import React, { useState } from 'react';
import { View, FlatList, Image, StyleSheet } from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';
import { useTranslation } from 'react-i18next';
import { radii, spacing, typography } from '../../../core/theme';
import { AppText } from '../../../shared/components/AppText';
import { getPosterUrl } from '../../../core/config/env';
import { useRTL } from '../../../shared/hooks/useRTL';
import { useResponsive } from '../../../shared/hooks/useResponsive';
import { useTheme } from '../../../shared/hooks/useTheme';
import { CastMember } from '../types/movie.types';

interface CastSectionProps {
  cast: CastMember[];
}

const CastItem: React.FC<{ member: CastMember }> = React.memo(({ member }) => {
  const { flexDirection, textAlign } = useRTL();
  const { moderateScale } = useResponsive();
  const { colors } = useTheme();
  const [imageError, setImageError] = useState(false);

  const avatarSize = moderateScale(56);
  const avatarUrl = getPosterUrl(member.profile_path, 'w342');

  return (
    <View style={[styles.item, { flexDirection }]}>
      <View
        style={[
          styles.avatarWrapper,
          {
            width: avatarSize,
            height: avatarSize,
            backgroundColor: colors.surface,
          },
        ]}
      >
        {avatarUrl && !imageError ? (
          <Image
            source={{ uri: avatarUrl }}
            style={styles.avatar}
            resizeMode="cover"
            onError={() => setImageError(true)}
          />
        ) : (
          <Ionicons
            name="person-outline"
            size={moderateScale(24)}
            color={colors.textSecondary}
          />
        )}
      </View>

      <View style={styles.info}>
        <AppText
          variant="caption"
          numberOfLines={2}
          style={[styles.name, { textAlign }]}
        >
          {member.name}
        </AppText>
        {member.character ? (
          <AppText
            variant="caption"
            numberOfLines={1}
            color={colors.textSecondary}
            style={[styles.character, { textAlign }]}
          >
            {member.character}
          </AppText>
        ) : null}
      </View>
    </View>
  );
});

export const CastSection: React.FC<CastSectionProps> = ({ cast }) => {
  const { t } = useTranslation();
  const { isRTL, textAlign } = useRTL();

  if (cast.length === 0) {
    return null;
  }

  return (
    <View style={styles.container}>
      <AppText variant="label" style={[styles.sectionTitle, { textAlign }]}>
        {t('details.cast')}
      </AppText>

      <FlatList
        data={cast}
        keyExtractor={item => String(item.id)}
        horizontal
        inverted={isRTL}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => <CastItem member={item} />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: spacing.xs,
    gap: spacing.sm + 4,
  },
  sectionTitle: {
    fontWeight: typography.weights.bold,
  },
  listContent: {
    gap: spacing.md,
  },
  item: {
    alignItems: 'center',
    gap: spacing.sm + 2,
    maxWidth: 185,
  },
  avatarWrapper: {
    borderRadius: radii.full,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  info: {
    flexShrink: 1,
    gap: 2,
  },
  name: {
    fontWeight: typography.weights.semiBold,
  },
  character: {
    fontSize: 11,
  },
});
