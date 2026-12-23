import { useTranslation } from 'react-i18next';

export const useRTL = () => {
  const { i18n } = useTranslation();
  const activeLang = i18n.resolvedLanguage ?? i18n.language ?? 'en';
  const isRTL = activeLang.toLowerCase().startsWith('ar');

  return {
    isRTL,
    flexDirection: (isRTL ? 'row-reverse' : 'row') as 'row' | 'row-reverse',
    textAlign: (isRTL ? 'right' : 'left') as 'left' | 'right',
    writingDirection: (isRTL ? 'rtl' : 'ltr') as 'ltr' | 'rtl',
  };
};
