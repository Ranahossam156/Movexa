import React from 'react';
import { View, StyleSheet } from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';
import { useTheme } from '../../../shared/hooks/useTheme';
import { useResponsive } from '../../../shared/hooks/useResponsive';
import { radii, spacing } from '../../../core/theme';

interface ProfileAvatarProps {
  size?: number;
}

export const ProfileAvatar: React.FC<ProfileAvatarProps> = ({ size = 96 }) => {
  const { colors } = useTheme();
  const { moderateScale } = useResponsive();
  const resolvedSize = moderateScale(size);

  return (
    <View style={styles.wrapper}>
      <View
        style={[
          styles.avatar,
          {
            width: resolvedSize,
            height: resolvedSize,
            backgroundColor: colors.primary,
          },
        ]}
      >
        <Ionicons name="person" size={resolvedSize * 0.48} color="#FFFFFF" />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  avatar: {
    borderRadius: radii.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
