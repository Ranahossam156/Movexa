import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from '@react-native-vector-icons/ionicons';
import { useTranslation } from 'react-i18next';
import { spacing, typography } from '../../core/theme';
import { AppText } from '../../shared/components/AppText';
import { useRTL } from '../../shared/hooks/useRTL';
import { useResponsive } from '../../shared/hooks/useResponsive';
import { useTheme } from '../../shared/hooks/useTheme';
import { MainTabParamList } from './types';

type IconName = React.ComponentProps<typeof Ionicons>['name'];

const TAB_CONFIG: Record<
  keyof MainTabParamList,
  { labelKey: string; activeIcon: IconName; inactiveIcon: IconName }
> = {
  Home: {
    labelKey: 'tabs.home',
    activeIcon: 'home',
    inactiveIcon: 'home-outline',
  },
  Search: {
    labelKey: 'tabs.search',
    activeIcon: 'compass',
    inactiveIcon: 'compass-outline',
  },
  Favorites: {
    labelKey: 'tabs.favorites',
    activeIcon: 'bookmark',
    inactiveIcon: 'bookmark-outline',
  },
  Profile: {
    labelKey: 'tabs.profile',
    activeIcon: 'person',
    inactiveIcon: 'person-outline',
  },
};

export const BottomTabBar: React.FC<BottomTabBarProps> = ({
  state,
  navigation,
}) => {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const { flexDirection } = useRTL();
  const { moderateScale } = useResponsive();
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.container,
        {
          flexDirection,
          backgroundColor: colors.background,
          borderTopColor: colors.border,
          paddingBottom: Math.max(insets.bottom, spacing.sm),
        },
      ]}
    >
      {state.routes.map((route, index) => {
        const isFocused = state.index === index;
        const config = TAB_CONFIG[route.name as keyof MainTabParamList];
        const tintColor = isFocused ? colors.primary : colors.textSecondary;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <TouchableOpacity
            key={route.key}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            onPress={onPress}
            activeOpacity={0.8}
            style={styles.tabItem}
          >
            <Ionicons
              name={isFocused ? config.activeIcon : config.inactiveIcon}
              size={moderateScale(22)}
              color={tintColor}
            />
            <AppText
              variant="caption"
              color={tintColor}
              numberOfLines={1}
              style={[styles.label, isFocused && styles.activeLabel]}
            >
              {t(config.labelKey)}
            </AppText>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderTopWidth: 1,
    paddingTop: spacing.sm + 2,
    paddingHorizontal: spacing.xs,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  label: {
    fontSize: 11,
    fontWeight: typography.weights.medium,
  },
  activeLabel: {
    fontWeight: typography.weights.bold,
  },
});
