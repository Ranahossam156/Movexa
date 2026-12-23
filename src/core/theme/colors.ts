export const darkColors = {
  background: '#191A1F',
  surface: '#1F222B',
  surfaceFocused: 'rgba(226, 18, 33, 0.08)',
  primary: '#E21221',
  primaryDisabled: '#C1242F',
  onPrimary: '#FFFFFF',
  danger: '#EF4444',
  textPrimary: '#FFFFFF',
  textSecondary: '#9E9E9E',
  border: '#35383F',
  borderFocused: '#E21221',
  divider: '#35383F',
  formIcons: '#A0A1A3',
  overlay: 'rgba(25, 26, 31, 0.72)',
  mediaOverlay: 'rgba(0, 0, 0, 0.25)',
} as const;

export const lightColors = {
  background: '#FFFFFF',
  surface: '#F5F5F7',
  surfaceFocused: 'rgba(226, 18, 33, 0.08)',
  primary: '#E21221',
  primaryDisabled: '#E8858C',
  onPrimary: '#FFFFFF',
  danger: '#DC2626',
  textPrimary: '#191A1F',
  textSecondary: '#616161',
  border: '#E0E0E0',
  borderFocused: '#E21221',
  divider: '#E5E7EB',
  formIcons: '#6B7280',
  overlay: 'rgba(255, 255, 255, 0.88)',
  mediaOverlay: 'rgba(0, 0, 0, 0.25)',
} as const;

export type ThemeMode = 'dark' | 'light';
export type Colors = { [K in keyof typeof darkColors]: string };

export const colors: Colors = darkColors;
