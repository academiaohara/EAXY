import Image from "next/image";
import Link from "next/link";
import { BRAND_HOME, BRAND_LABELS, BRAND_LOGOS, BRAND_LOGO_RATIO, type BrandSection } from "@/lib/brand/illi";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  href?: string;
  className?: string;
  /** Fondo sobre el que se dibuja (solo cambia el anillo de foco). */
  tone?: "light" | "dark";
  /** Sección de la web: general, instituto (School) o universidad (University). */
  section?: BrandSection;
  /** Alto del logotipo en píxeles. */
  height?: number;
};

export function BrandLogo({
  href,
  className,
  tone = "light",
  section = "school",
  height = 44,
}: BrandLogoProps) {
  return (
    <Link
      href={href ?? BRAND_HOME[section]}
      className={cn(
        "group inline-flex items-center rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-indigo-brand/40 focus-visible:ring-offset-4",
        tone === "dark" ? "focus-visible:ring-offset-night" : "focus-visible:ring-offset-paper",
        className,
      )}
      aria-label={`${BRAND_LABELS[section]}, ir al inicio`}
    >
      <Image
        src={BRAND_LOGOS[section]}
        alt=""
        width={Math.round(height * BRAND_LOGO_RATIO)}
        height={height}
        unoptimized
        priority
        className="h-auto transition-transform duration-300 group-hover:-translate-y-px"
        style={{ height, width: "auto" }}
      />
    </Link>
  );
}
