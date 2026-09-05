import Image from "next/image";
import { siteConfig } from "@/lib/site-config";

interface LogoProps {
  className?: string;
  priority?: boolean;
  iconOnly?: boolean;
  size?: number;
}

export function Logo({
  className = "",
  priority = false,
  iconOnly = false,
  size,
}: LogoProps) {
  if (iconOnly) {
    const iconDim = size || 56;
    return (
      <span className="relative inline-flex items-center shrink-0">
        <Image
          src="/om-symbol.png"
          alt={siteConfig.name}
          width={iconDim}
          height={iconDim}
          priority={priority}
          className={`logo-light h-auto w-auto object-contain ${className}`}
        />
        <Image
          src="/om-symbol-dark.png"
          alt={siteConfig.name}
          width={iconDim}
          height={iconDim}
          priority={priority}
          className={`logo-dark h-auto w-auto object-contain ${className}`}
        />
      </span>
    );
  }

  return (
    <span className="relative inline-flex items-center shrink-0">
      <Image
        src="/logo.png"
        alt={`${siteConfig.name} — Astrology & Spiritual Guidance`}
        width={208}
        height={64}
        priority={priority}
        className={`logo-light h-11 w-auto max-w-none object-contain sm:h-13 ${className}`}
      />
      <Image
        src="/logo-dark.png"
        alt={`${siteConfig.name} — Astrology & Spiritual Guidance`}
        width={208}
        height={64}
        priority={priority}
        className={`logo-dark h-11 w-auto max-w-none object-contain sm:h-13 ${className}`}
      />
    </span>
  );
}

