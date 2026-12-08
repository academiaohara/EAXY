import { cn } from "@/lib/utils";

type OrbitMarkProps = {
  className?: string;
};

/**
 * Órbitas con flecha y destello que recogen el gesto del logotipo de illi
 * (las flechas que rodean la palabra y la estrella dentro de la «O»).
 */
export function OrbitMark({ className }: OrbitMarkProps) {
  return (
    <svg viewBox="0 0 800 800" fill="none" className={cn(className)} aria-hidden>
      <defs>
        <linearGradient id="ohara-orbit-a" x1="0" y1="0" x2="800" y2="800" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="0.5" stopColor="#5ac8fa" stopOpacity="0.7" />
          <stop offset="1" stopColor="#5856d6" stopOpacity="0.2" />
        </linearGradient>
        <linearGradient id="ohara-orbit-b" x1="800" y1="0" x2="0" y2="800" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#5856d6" stopOpacity="0.9" />
          <stop offset="1" stopColor="#5ac8fa" stopOpacity="0.1" />
        </linearGradient>
      </defs>

      <g className="ohara-orbit">
        <circle cx="400" cy="400" r="300" stroke="url(#ohara-orbit-a)" strokeWidth="1.5" strokeDasharray="1500 400" />
        <path d="M 694 330 l 10 22 l 14 -20" stroke="#bfeaff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g className="ohara-orbit-reverse">
        <circle cx="400" cy="400" r="220" stroke="url(#ohara-orbit-b)" strokeWidth="1" strokeDasharray="900 480" />
        <circle cx="180" cy="400" r="4" fill="#5ac8fa" />
      </g>
      <circle cx="400" cy="400" r="370" stroke="#ffffff" strokeOpacity="0.06" />

      <path
        d="M400 352 C 404 384 416 396 448 400 C 416 404 404 416 400 448 C 396 416 384 404 352 400 C 384 396 396 384 400 352 Z"
        fill="url(#ohara-orbit-a)"
        opacity="0.9"
      />
    </svg>
  );
}
