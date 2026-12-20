export const colors = {
  background: '#191A1F',
  surface: '#1F222B',
  surfaceFocused: 'rgba(226, 18, 33, 0.08)',
  primary: '#E21221',
  primaryDisabled: '#C1242F',
  textPrimary: '#FFFFFF',
  textSecondary: '#9E9E9E',
  border: '#35383F',
  borderFocused: '#E21221',
  divider: '#35383F',
  formIcons: '#A0A1A3',
} as const;

export type Colors = typeof colors;
