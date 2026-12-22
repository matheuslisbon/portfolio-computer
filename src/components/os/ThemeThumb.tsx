import { palettes } from "@/components/wallpaper/palettes";
import type { ThemeId } from "@/lib/themes";

/** Miniatura do papel de parede de um tema. */
export default function ThemeThumb({ theme, className = "" }: { theme: ThemeId; className?: string }) {
  const { colors, levels } = palettes[theme];
  const sky = `ceu-${theme}`;

  return (
    <svg aria-hidden viewBox="0 0 96 60" preserveAspectRatio="xMidYMid slice" className={className}>
      <defs>
        <linearGradient id={sky} x2="0" y2="1">
          <stop offset="0.05" stopColor={colors.top} />
          <stop offset="0.45" stopColor={colors.middle} />
          <stop offset="0.8" stopColor={colors.horizon} />
        </linearGradient>
      </defs>
      <path d="M0 0H96V60H0Z" fill={`url(#${sky})`} />
      {levels.aurora > 0.5 && (
        <path d="M0 26Q22 8 46 20T96 12V0H0Z" fill={colors.aurora} opacity="0.45" />
      )}
      <circle cx="68" cy="19" r="8" fill={colors.orb} />
      {levels.planet > 0 && (
        <ellipse cx="68" cy="19" rx="16" ry="3.6" transform="rotate(-20 68 19)" fill="none" stroke={colors.orb} strokeWidth="1.6" opacity="0.8" />
      )}
      <path d="M0 42L16 29L27 37L43 25L60 39L76 31L96 41V60H0Z" fill={colors.far} />
      <path d="M0 50L18 41L36 49L56 40L78 50L96 44V60H0Z" fill={colors.near} />
    </svg>
  );
}
