import { useThemeStore } from '../../core/theme/useThemeStore';

export const useTheme = () => {
  const mode = useThemeStore(s => s.mode);
  const isDark = useThemeStore(s => s.isDark);
  const colors = useThemeStore(s => s.colors);
  const toggleTheme = useThemeStore(s => s.toggleTheme);
  const setTheme = useThemeStore(s => s.setTheme);

  return { mode, isDark, colors, toggleTheme, setTheme };
};
