import { ProductionSector } from '@/types';
import { SECTORS } from '@/constants';

export const getSectorColor = (sector: ProductionSector): string => {
  return SECTORS.find(s => s.value === sector)?.color || '#6b7280';
};

export const getSectorLabel = (sector: ProductionSector): string => {
  return SECTORS.find(s => s.value === sector)?.label || sector;
};

export const getSectorIcon = (sector: ProductionSector): string => {
  return SECTORS.find(s => s.value === sector)?.icon || '📍';
};

export const formatNumber = (num: number): string => {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
};

export const formatCurrency = (amount: number, currency: string = 'FCFA'): string => {
  return `${formatNumber(amount)} ${currency}`;
};

export const calculatePercentage = (value: number, total: number): number => {
  if (total === 0) return 0;
  return Math.round((value / total) * 100);
};

export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let timeoutId: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

export const cn = (...classes: (string | undefined | null | false)[]): string => {
  return classes.filter(Boolean).join(' ');
};

export const getIntensityColor = (value: number, max: number): string => {
  const ratio = value / max;
  if (ratio > 0.75) return '#15803d';
  if (ratio > 0.5) return '#22c55e';
  if (ratio > 0.25) return '#86efac';
  return '#dcfce7';
};