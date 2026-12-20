import { GraduationCapIcon } from "lucide-react";
import { createElement, type ComponentType, type ReactNode, type SVGProps } from "react";

export type DegreeLogoComponent = ComponentType<SVGProps<SVGSVGElement>>;

type DegreeSvgProps = SVGProps<SVGSVGElement> & {
  children: ReactNode;
};

function DegreeSvg({ children, ...props }: DegreeSvgProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {children}
    </svg>
  );
}

/** Ingeniería Mecánica: dos engranajes engranados con ejes marcados. */
export function MecanicaLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <DegreeSvg {...props}>
      <path d="M12.6 13.8L14.4 13.8L14.4 15.8L12.6 15.8L11.7 17.3L12.6 18.9L10.9 19.9L10 18.3L8.2 18.3L7.3 19.9L5.6 18.9L6.5 17.3L5.6 15.8L3.8 15.8L3.8 13.8L5.6 13.8L6.5 12.3L5.6 10.7L7.3 9.7L8.2 11.3L10 11.3L10.9 9.7L12.6 10.7L11.7 12.3Z" />
      <circle cx="9.1" cy="14.8" r="1.45" fill="currentColor" stroke="none" />
      <path
        d="M18.9 8L20 9.1L18.6 10.5L17.5 9.4L15.9 9.4L14.8 10.5L13.4 9.1L14.5 8L14.5 6.4L13.4 5.3L14.8 3.9L15.9 5L17.5 5L18.6 3.9L20 5.3L18.9 6.4Z"
        strokeOpacity={0.68}
      />
      <circle cx="16.7" cy="7.2" r="1.15" fill="currentColor" stroke="none" />
    </DegreeSvg>
  );
}

/** Tecnologías Industriales: brazo robótico articulado con base técnica y pinza. */
export function TecnologiasIndustrialesLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <DegreeSvg {...props}>
      <path d="M4.2 20.2H12.4" />
      <path d="M6.2 20.2L7.1 17.2H9.5L10.4 20.2" strokeOpacity={0.55} />
      <path d="M8.3 15.6L5.8 10.4L13.6 6.4L16.4 8.2" />
      <path d="M16.4 8.2L18.9 6.2L20.5 7.7" />
      <path d="M16.4 8.2L18.5 10.8L20.4 10.3" />
      <circle cx="8.3" cy="15.6" r="1.65" fill="currentColor" stroke="none" />
      <circle cx="5.8" cy="10.4" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="13.6" cy="6.4" r="1.4" fill="currentColor" stroke="none" />
    </DegreeSvg>
  );
}

/** Máster en Ingeniería Industrial: birrete académico coronando una corona dentada industrial. */
export function MasterIndustrialLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <DegreeSvg {...props}>
      <path d="M12 3.3L20.5 7.1L12 10.9L3.5 7.1Z" />
      <path d="M7.3 9V12.2C7.3 13.4 9.4 14.3 12 14.3C14.6 14.3 16.7 13.4 16.7 12.2V9" />
      <path d="M19.8 7.8V12.2" strokeOpacity={0.62} />
      <circle cx="19.8" cy="13.1" r="1.05" fill="currentColor" stroke="none" />
      <path d="M5.6 18.8H7.8L8.5 17.1H10.5L11.2 15.8H12.8L13.5 17.1H15.5L16.2 18.8H18.4" strokeOpacity={0.6} />
      <path d="M4.6 20.5H19.4" strokeOpacity={0.48} />
    </DegreeSvg>
  );
}

/** Electrónica Industrial y Automática: microchip con patillas simétricas y señal PWM interior. */
export function ElectronicaLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <DegreeSvg {...props}>
      <rect x="6.5" y="6.5" width="11" height="11" rx="2.2" />
      <path d="M9.5 3.4V6.5M14.5 3.4V6.5M9.5 17.5V20.6M14.5 17.5V20.6" strokeOpacity={0.55} />
      <path d="M3.4 9.5H6.5M3.4 14.5H6.5M17.5 9.5H20.6M17.5 14.5H20.6" strokeOpacity={0.55} />
      <path d="M8.8 13.6H10.5V10.1H13.5V13.9H15.2" />
    </DegreeSvg>
  );
}

/** Ingeniería Eléctrica: anillo trifásico con nodos a 120° y rayo central. */
export function ElectricaLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <DegreeSvg {...props}>
      <circle cx="12" cy="12" r="8.1" strokeOpacity={0.48} />
      <circle cx="12" cy="3.9" r="1.55" fill="currentColor" stroke="none" />
      <circle cx="5" cy="16.05" r="1.55" fill="currentColor" stroke="none" />
      <circle cx="19" cy="16.05" r="1.55" fill="currentColor" stroke="none" />
      <path d="M13.2 6.8L8.8 12.3H12.2L10.8 17.2L15.2 11.7H11.8Z" />
    </DegreeSvg>
  );
}

/** Química Industrial: matraz Erlenmeyer con nivel, burbujas ascendentes y anillo hexagonal. */
export function QuimicaLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <DegreeSvg {...props}>
      <path d="M9.6 3.5H14.4" />
      <path d="M10.4 3.5V8.3L5.2 17.6A1.8 1.8 0 0 0 6.8 20.2H17.2A1.8 1.8 0 0 0 18.8 17.6L13.6 8.3V3.5" />
      <path d="M7.6 13.5H9.6M14.4 13.5H16.4" strokeOpacity={0.48} />
      <polygon points="12,13.6 14.1,14.8 14.1,17.2 12,18.4 9.9,17.2 9.9,14.8" />
      <circle cx="12" cy="16" r="0.85" fill="currentColor" stroke="none" />
      <circle cx="11.5" cy="10.4" r="0.85" fill="currentColor" stroke="none" />
      <circle cx="12.2" cy="7.2" r="0.75" fill="currentColor" stroke="none" />
    </DegreeSvg>
  );
}

/** Ingeniería y Ciencia de Datos: barras ascendentes cruzadas por una red de nodos y tendencia. */
export function DatosLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <DegreeSvg {...props}>
      <path d="M3.8 19.8H20.2" strokeOpacity={0.46} />
      <rect x="5" y="14" width="3" height="5.8" rx="0.8" strokeOpacity={0.46} />
      <rect x="10.5" y="11.2" width="3" height="8.6" rx="0.8" strokeOpacity={0.46} />
      <rect x="16" y="8.2" width="3" height="11.6" rx="0.8" strokeOpacity={0.46} />
      <path d="M5.6 9.8L10.4 6.6L14.5 9L18.8 4.6" />
      <circle cx="5.6" cy="9.8" r="1.45" fill="currentColor" stroke="none" />
      <circle cx="10.4" cy="6.6" r="1.45" fill="currentColor" stroke="none" />
      <circle cx="14.5" cy="9" r="1.45" fill="currentColor" stroke="none" />
      <circle cx="18.8" cy="4.6" r="1.45" fill="currentColor" stroke="none" />
    </DegreeSvg>
  );
}

/** Organización Industrial: diagrama de red PERT con camino crítico y bifurcación. */
export function OrganizacionLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <DegreeSvg {...props}>
      <path d="M6.4 10.7L10.4 7.5M13.6 7.5L17.4 10.5" />
      <path d="M6.4 13.3L10.4 16.5M13.6 16.5L17.4 13.5" strokeOpacity={0.48} />
      <circle cx="4.8" cy="12" r="2" />
      <circle cx="12" cy="6.2" r="2" />
      <circle cx="12" cy="17.8" r="2" strokeOpacity={0.62} />
      <circle cx="19" cy="12" r="2.2" />
      <circle cx="19" cy="12" r="1" fill="currentColor" stroke="none" />
    </DegreeSvg>
  );
}

/** Informática en Tecnologías de la Información: ventana de terminal con corchetes de código. */
export function InformaticaLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <DegreeSvg {...props}>
      <rect x="3.3" y="4.5" width="17.4" height="15" rx="2.4" />
      <path d="M3.3 8.5H20.7" strokeOpacity={0.48} />
      <circle cx="6" cy="6.5" r="0.85" fill="currentColor" stroke="none" />
      <circle cx="8.5" cy="6.5" r="0.85" fill="currentColor" stroke="none" />
      <path d="M8.8 11.9L6.5 14L8.8 16.1" />
      <path d="M15.2 11.9L17.5 14L15.2 16.1" />
      <path d="M13.1 11.3L10.9 16.7" strokeOpacity={0.75} />
    </DegreeSvg>
  );
}

/** Telecomunicaciones: torre emisora con ondas electromagnéticas concéntricas. */
export function TelecomunicacionesLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <DegreeSvg {...props}>
      <circle cx="12" cy="7.2" r="1.65" fill="currentColor" stroke="none" />
      <path d="M12 8.9V19.8" />
      <path d="M8.4 19.8L11.2 11.4M15.6 19.8L12.8 11.4" />
      <path d="M9.6 16H14.4" strokeOpacity={0.6} />
      <path d="M8.4 4.2A4.8 4.8 0 0 0 8.4 10.2M15.6 4.2A4.8 4.8 0 0 1 15.6 10.2" />
      <path d="M5.7 2.8A7.6 7.6 0 0 0 5.7 11.6M18.3 2.8A7.6 7.6 0 0 1 18.3 11.6" strokeOpacity={0.52} />
    </DegreeSvg>
  );
}

export const DEGREE_LOGOS: Record<string, DegreeLogoComponent> = {
  mecanica: MecanicaLogo,
  "tecnologias-industriales": TecnologiasIndustrialesLogo,
  "master-industrial": MasterIndustrialLogo,
  electronica: ElectronicaLogo,
  electrica: ElectricaLogo,
  quimica: QuimicaLogo,
  datos: DatosLogo,
  organizacion: OrganizacionLogo,
  informatica: InformaticaLogo,
  telecomunicaciones: TelecomunicacionesLogo,
};

/** Devuelve el logotipo propio de una titulación o el birrete por defecto. */
export function getDegreeLogo(slug: string): DegreeLogoComponent {
  return DEGREE_LOGOS[slug] ?? GraduationCapIcon;
}

/** Renderiza el logotipo de una titulación dentro de JSX sin crear componentes dinámicos en render. */
export function DegreeLogo({ slug, ...props }: SVGProps<SVGSVGElement> & { slug: string }) {
  return createElement(getDegreeLogo(slug), props);
}
