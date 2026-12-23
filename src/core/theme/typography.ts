export const typography = {
  sizes: {
    caption: 13,
    body: 14,
    label: 15,
    title: 28,
  },
  weights: {
    regular: '400' as const,
    medium: '500' as const,
    semiBold: '600' as const,
    bold: '700' as const,
    black: '900' as const,
  },
  letterSpacing: {
    title: 0.3,
  },
} as const;

export type Typography = typeof typography;
