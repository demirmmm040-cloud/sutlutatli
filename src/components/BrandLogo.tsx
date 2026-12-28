import { BRAND_ASSETS } from '../data/storeData';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<BrandLogoProps['size']>, string> = {
  sm: 'w-9 h-9',
  md: 'w-12 h-12',
  lg: 'w-20 h-20',
  xl: 'w-28 h-28 md:w-32 md:h-32',
};

export function BrandLogo({ size = 'md', className = '' }: BrandLogoProps) {
  return (
    <img
      src={BRAND_ASSETS.logo}
      alt="Tatlı Rüyalar Sütlü Tatlılar Logosu"
      referrerPolicy="no-referrer"
      className={`${SIZE_CLASSES[size]} rounded-full object-contain bg-white shrink-0 select-none ${className}`}
    />
  );
}
