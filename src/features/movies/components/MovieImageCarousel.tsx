import React, { useState, useCallback, useEffect, useRef } from 'react';
import {
  View,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Defs, LinearGradient, Stop, Rect } from 'react-native-svg';
import Ionicons from '@react-native-vector-icons/ionicons';
import { radii, spacing } from '../../../core/theme';
import { getPosterUrl } from '../../../core/config/env';
import { useRTL } from '../../../shared/hooks/useRTL';
import { useResponsive } from '../../../shared/hooks/useResponsive';
import { useTheme } from '../../../shared/hooks/useTheme';

const AUTO_SWAP_INTERVAL_MS = 2000;

interface MovieImageCarouselProps {
  imagePaths: string[];
  onBackPress: () => void;
}

const CarouselSlide: React.FC<{
  path: string;
  width: number;
  height: number;
}> = React.memo(({ path, width, height }) => {
  const [failed, setFailed] = useState(false);
  const { moderateScale } = useResponsive();
  const { colors } = useTheme();
  const uri = getPosterUrl(path, 'w780');

  if (!uri || failed) {
    return (
      <View
        style={[
          styles.fallbackSlide,
          { width, height, backgroundColor: colors.surface },
        ]}
      >
        <Ionicons
          name="image-outline"
          size={moderateScale(48)}
          color={colors.textSecondary}
        />
      </View>
    );
  }

  return (
    <Image
      source={{ uri }}
      style={{ width, height }}
      resizeMode="cover"
      onError={() => setFailed(true)}
    />
  );
});

export const MovieImageCarousel: React.FC<MovieImageCarouselProps> = ({
  imagePaths,
  onBackPress,
}) => {
  const insets = useSafeAreaInsets();
  const { isRTL, flexDirection } = useRTL();
  const { width, height, moderateScale } = useResponsive();
  const { colors } = useTheme();
  const [activeIndex, setActiveIndex] = useState(0);

  const flatListRef = useRef<FlatList<string>>(null);
  const isDraggingRef = useRef(false);

  const carouselHeight = Math.min(Math.max(height * 0.36, 260), 380);

  useEffect(() => {
    if (imagePaths.length <= 1) {
      return;
    }

    const timer = setInterval(() => {
      if (isDraggingRef.current) {
        return;
      }

      setActiveIndex(prev => {
        const nextIndex = (prev + 1) % imagePaths.length;
        flatListRef.current?.scrollToIndex({
          index: nextIndex,
          animated: true,
        });
        return nextIndex;
      });
    }, AUTO_SWAP_INTERVAL_MS);

    return () => clearInterval(timer);
  }, [imagePaths.length]);

  const handleMomentumScrollEnd = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      const index = Math.round(e.nativeEvent.contentOffset.x / width);
      setActiveIndex(index);
      isDraggingRef.current = false;
    },
    [width],
  );

  const getItemLayout = useCallback(
    (_: ArrayLike<string> | null | undefined, index: number) => ({
      length: width,
      offset: width * index,
      index,
    }),
    [width],
  );

  return (
    <View
      style={[
        styles.container,
        { height: carouselHeight, backgroundColor: colors.surface },
      ]}
    >
      {imagePaths.length > 0 ? (
        <FlatList
          ref={flatListRef}
          data={imagePaths}
          keyExtractor={(item, index) => `${item}-${index}`}
          horizontal
          inverted={isRTL}
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          getItemLayout={getItemLayout}
          onScrollBeginDrag={() => {
            isDraggingRef.current = true;
          }}
          onScrollEndDrag={() => {
            isDraggingRef.current = false;
          }}
          onMomentumScrollEnd={handleMomentumScrollEnd}
          renderItem={({ item }) => (
            <CarouselSlide path={item} width={width} height={carouselHeight} />
          )}
        />
      ) : (
        <View
          style={[
            styles.fallbackSlide,
            { width, height: carouselHeight, backgroundColor: colors.surface },
          ]}
        >
          <Ionicons
            name="film-outline"
            size={moderateScale(52)}
            color={colors.textSecondary}
          />
        </View>
      )}

      <Svg style={StyleSheet.absoluteFill} pointerEvents="none">
        <Defs>
          <LinearGradient id="detailsScrim" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={colors.background} stopOpacity="0.6" />
            <Stop offset="0.35" stopColor={colors.background} stopOpacity="0" />
            <Stop
              offset="0.75"
              stopColor={colors.background}
              stopOpacity="0.35"
            />
            <Stop offset="1" stopColor={colors.background} stopOpacity="1" />
          </LinearGradient>
        </Defs>
        <Rect
          x="0"
          y="0"
          width="100%"
          height="100%"
          fill="url(#detailsScrim)"
        />
      </Svg>

      <View
        style={[
          styles.topBar,
          { flexDirection, paddingTop: insets.top + spacing.sm },
        ]}
        pointerEvents="box-none"
      >
        <TouchableOpacity
          onPress={onBackPress}
          style={[styles.backButton, { backgroundColor: colors.overlay }]}
          hitSlop={10}
          activeOpacity={0.8}
        >
          <Ionicons
            name={isRTL ? 'arrow-forward' : 'arrow-back'}
            size={moderateScale(22)}
            color={colors.textPrimary}
          />
        </TouchableOpacity>
      </View>

      {imagePaths.length > 1 ? (
        <View
          style={[styles.dotsContainer, { flexDirection }]}
          pointerEvents="none"
        >
          {imagePaths.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                index === activeIndex && [
                  styles.dotActive,
                  { backgroundColor: colors.primary },
                ],
              ]}
            />
          ))}
        </View>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  fallbackSlide: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  topBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingHorizontal: spacing.md,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: radii.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotsContainer: {
    position: 'absolute',
    bottom: spacing.sm + 4,
    left: 0,
    right: 0,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: radii.full,
    backgroundColor: 'rgba(255, 255, 255, 0.35)',
  },
  dotActive: {
    width: 18,
  },
});
