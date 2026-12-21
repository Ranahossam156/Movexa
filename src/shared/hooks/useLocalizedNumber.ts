import { useTranslation } from 'react-i18next';
import { formatNumber } from '../../core/i18n/formatters';

export const useLocalizedNumber = () => {
  const { i18n } = useTranslation();

  const format = (value: number, options?: Intl.NumberFormatOptions) => {
    return formatNumber(value, i18n.resolvedLanguage ?? i18n.language, options);
  };

  return { format };
};
