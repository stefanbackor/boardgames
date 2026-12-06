import { useTranslation } from 'react-i18next'
import type { TokenSource } from '@/utils/tokenInventory'

/**
 * Translated names of where a character's tokens come from.
 * Uses direct t() calls for static analysis compatibility.
 */
export function useTokenSourceLabels(): Record<TokenSource, string> {
  const { t } = useTranslation()

  return {
    tb: t('Trouble Brewing'),
    snv: t('Sects and Violets'),
    bmr: t('Bad Moon Rising'),
    carousel: t('Experimental'),
    fabled: t('Fabled'),
    loric: t('Loric'),
    custom: t('Custom'),
  }
}
