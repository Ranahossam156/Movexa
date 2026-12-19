import { useWindowDimensions } from 'react-native';

const BASE_WIDTH = 375;

export const useResponsive = () => {
  const { width, height } = useWindowDimensions();
  const scale = (size: number) => Math.round((width / BASE_WIDTH) * size);
  const moderateScale = (size: number, factor = 0.5) =>
    Math.round(size + (scale(size) - size) * factor);

  return { width, height, scale, moderateScale, isSmallDevice: width < 360 };
};
