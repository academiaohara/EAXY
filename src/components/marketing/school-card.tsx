import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon } from "lucide-react";
import { BRAND_LABELS, BRAND_LOGOS, BRAND_LOGO_RATIO } from "@/lib/brand/illi";

type SchoolCardProps = {
  school: "school" | "university";
  tag: string;
  level: string;
  description: string;
  href: string | null;
  cta: string;
};

/** Tarjeta de una escuela de illi education (school azul, university roja). */
export function SchoolCard({ school, tag, level, description, href, cta }: SchoolCardProps) {
  const isSchool = school === "school";
  const external = href?.startsWith("http");
  const logoHeight = 72;

  return (
    <article
      className={`group relative isolate overflow-hidden rounded-[2rem] p-9 text-white ${
        isSchool
          ? "bg-night-sky"
          : "bg-[#14040a] bg-[radial-gradient(48rem_26rem_at_85%_-10%,rgb(224_41_26/0.5),transparent_70%),radial-gradient(30rem_20rem_at_0%_110%,rgb(122_0_32/0.55),transparent_70%)]"
      }`}
    >
      <div className="ohara-stars pointer-events-none absolute inset-0 -z-10 opacity-60" aria-hidden />
      <div className="flex items-start justify-between gap-4">
        <Image
          src={BRAND_LOGOS[school]}
          alt={BRAND_LABELS[school]}
          width={Math.round(logoHeight * BRAND_LOGO_RATIO)}
          height={logoHeight}
          unoptimized
          style={{ height: logoHeight, width: "auto" }}
        />
        <span className="rounded-full border border-white/15 bg-white/[0.07] px-3 py-1 text-xs font-semibold text-white/80">
          {tag}
        </span>
      </div>
      <p className="mt-10 font-brand text-sm font-medium uppercase italic tracking-[0.24em] text-white/55">
        {isSchool ? "School" : "University"} · {level}
      </p>
      <p className="mt-3 max-w-md text-lg leading-relaxed text-white/80">{description}</p>
      {href ? (
        <Link
          href={href}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className={`mt-8 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition ${
            isSchool
              ? "bg-white text-night hover:bg-sky-tint"
              : "bg-white text-[#7a0020] hover:bg-[#ffe9e6]"
          }`}
        >
          {cta}
          {external ? (
            <ArrowUpRightIcon className="size-4" aria-hidden />
          ) : (
            <ArrowRightIcon className="size-4" aria-hidden />
          )}
        </Link>
      ) : (
        <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-white/70">
          Enlace disponible muy pronto
        </p>
      )}
    </article>
  );
}
