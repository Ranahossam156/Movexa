import { useWindowDimensions } from 'react-native';

const BASE_WIDTH = 375;

export const useResponsive = () => {
  const { width, height } = useWindowDimensions();

  const scale = (size: number) => Math.round((width / BASE_WIDTH) * size);
  const moderateScale = (size: number, factor = 0.5) =>
    Math.round(size + (scale(size) - size) * factor);

  const gridColumns = width >= 768 ? 4 : width >= 600 ? 3 : 2;
  const getCardWidth = (gap: number) =>
    Math.floor((width - gap * (gridColumns + 1)) / gridColumns);

  return {
    width,
    height,
    scale,
    moderateScale,
    isSmallDevice: width < 360,
    isTablet: width >= 600,
    gridColumns,
    getCardWidth,
  };
};
