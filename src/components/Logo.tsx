import Image from "next/image";
import { siteConfig } from "@/lib/site-config";

interface LogoProps {
  size?: number;
  className?: string;
  priority?: boolean;
}

export function Logo({ size = 56, className = "", priority = false }: LogoProps) {
  return (
    <Image
      src={siteConfig.logo}
      alt={`${siteConfig.name} — ${siteConfig.tagline}`}
      width={size}
      height={size}
      priority={priority}
      className={`rounded-full object-cover ${className}`}
    />
  );
}
