export const formatNumber = (
  value: number,
  language: string,
  options?: Intl.NumberFormatOptions,
): string => {
  const isArabic = language.startsWith('ar');

  const formatted = new Intl.NumberFormat(
    isArabic ? 'ar-EG-u-nu-arab' : 'en-US',
    options,
  ).format(value);

  if (isArabic) {
    return formatted.replace(/\u066B/g, '.').replace(/\u066C/g, ',');
  }

  return formatted;
};
