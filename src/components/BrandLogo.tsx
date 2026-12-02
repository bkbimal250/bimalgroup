import logoSvg from '@/src/assets/logo.svg?raw';
import { cn } from '@/src/lib/utils';

type BrandLogoVariant = 'horizontal' | 'symbol';

interface BrandLogoProps {
  variant?: BrandLogoVariant;
  label?: string;
  className?: string;
}

const themedLogoSvg = logoSvg
  .replace(
    'role="img" aria-label="Bimal Global"',
    'aria-hidden="true" focusable="false"',
  )
  .replaceAll('fill="#000104"', 'fill="var(--brand-ink)"')
  .replaceAll('fill="#0067af"', 'fill="var(--brand-primary)"')
  .replaceAll('fill="#01245b"', 'fill="var(--brand-primary)"')
  .replaceAll('fill="#0296e0"', 'fill="var(--brand-secondary)"')
  .replaceAll('fill="#007acd"', 'fill="var(--brand-primary)"')
  .replaceAll('fill="#00f1fd"', 'fill="var(--brand-highlight)"')
  .replaceAll('fill="#007579"', 'fill="var(--brand-secondary)"')
  .replaceAll('fill="#0037a7"', 'fill="var(--brand-primary)"')
  .replaceAll('fill="#63f7fb"', 'fill="var(--brand-highlight)"')
  .replace('<svg ', '<svg class="brand-logo-svg" ');

export function BrandLogo({
  variant = 'horizontal',
  label = 'Bimal Global',
  className,
}: BrandLogoProps) {
  const markup =
    variant === 'symbol'
      ? themedLogoSvg.replace(
          'viewBox="0 0 2092 497"',
          'viewBox="0 0 500 497"',
        )
      : themedLogoSvg;

  return (
    <span
      role="img"
      aria-label={label}
      className={cn(
        'brand-logo block',
        variant === 'symbol' ? 'aspect-square' : 'aspect-[2092/497]',
        className,
      )}
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
}
