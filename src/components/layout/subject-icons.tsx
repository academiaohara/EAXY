import { GraduationCapIcon } from "lucide-react";
import { createElement, type ComponentType, type ReactNode, type SVGProps } from "react";
import type { SubjectKey } from "@/lib/navigation/subjects";

export type SubjectIcon = ComponentType<SVGProps<SVGSVGElement>>;

type SubjectSvgProps = SVGProps<SVGSVGElement> & {
  children: ReactNode;
};

function SubjectSvg({ children, ...props }: SubjectSvgProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.85}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {children}
    </svg>
  );
}

/** Matemáticas: ejes cartesianos con flechas, parábola y vértice marcado. */
export function MatematicasIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <SubjectSvg {...props}>
      <path d="M3.5 16.5H20.5" strokeOpacity={0.48} />
      <path d="M12 3.5V20.5" strokeOpacity={0.48} />
      <path d="M10.4 5.1L12 3.5L13.6 5.1" strokeOpacity={0.48} />
      <path d="M18.9 14.9L20.5 16.5L18.9 18.1" strokeOpacity={0.48} />
      <path d="M5.5 5.5Q12 27.5 18.5 5.5" />
      <circle cx="12" cy="16.5" r="1.8" fill="currentColor" stroke="none" />
    </SubjectSvg>
  );
}

/** Física y Química: átomo de tres órbitas con núcleo y tres electrones simétricos. */
export function FisicaIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <SubjectSvg {...props}>
      <ellipse cx="12" cy="12" rx="8.8" ry="3.5" strokeOpacity={0.48} />
      <ellipse cx="12" cy="12" rx="8.8" ry="3.5" transform="rotate(-60 12 12)" />
      <ellipse cx="12" cy="12" rx="8.8" ry="3.5" transform="rotate(60 12 12)" />
      <circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" />
      <circle cx="3.2" cy="12" r="1.45" fill="currentColor" stroke="none" />
      <circle cx="16.4" cy="4.4" r="1.45" fill="currentColor" stroke="none" />
      <circle cx="16.4" cy="19.6" r="1.45" fill="currentColor" stroke="none" />
    </SubjectSvg>
  );
}

/** Tecnología: medio engranaje mecánico unido a pistas y nodos de placa electrónica. */
export function TecnologiaIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <SubjectSvg {...props}>
      <path d="M11.5 6.2A5.8 5.8 0 0 0 8.8 6.9L7.4 5.4L5.4 7.4L6.9 8.8A5.8 5.8 0 0 0 5.9 10.7H3.5V13.3H5.9A5.8 5.8 0 0 0 6.9 15.2L5.4 16.6L7.4 18.6L8.8 17.1A5.8 5.8 0 0 0 11.5 17.8Z" />
      <path d="M11.5 9.5A2.5 2.5 0 0 0 11.5 14.5" strokeOpacity={0.55} />
      <path d="M11.5 8.4H15.8L17.45 6.75" />
      <circle cx="18.4" cy="5.8" r="1.35" />
      <path d="M11.5 12H17.85" />
      <circle cx="19.2" cy="12" r="1.35" />
      <path d="M11.5 15.6H15.8L17.45 17.25" />
      <circle cx="18.4" cy="18.2" r="1.35" />
    </SubjectSvg>
  );
}

/** Dibujo Técnico: compás de precisión trazando un arco de construcción. */
export function DibujoIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <SubjectSvg {...props}>
      <path d="M12 2.8V4.9" />
      <circle cx="12" cy="6.8" r="1.9" />
      <path d="M11.2 8.5L6.5 19.8" />
      <path d="M12.8 8.5L17.5 19.8" />
      <path d="M4.2 14.8A11.2 11.2 0 0 0 19.8 14.8" strokeOpacity={0.55} />
    </SubjectSvg>
  );
}

/** Máquinas Eléctricas: arcos de campo magnético giratorio en torno a un rayo eléctrico. */
export function MaquinasElectricasIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <SubjectSvg {...props}>
      <path d="M4.3 9.9A8 8 0 0 1 19.25 8.6" />
      <path d="M16.8 7.4L19.25 8.6L19.9 6" />
      <path d="M19.7 14.1A8 8 0 0 1 4.75 15.4" />
      <path d="M7.2 16.6L4.75 15.4L4.1 18" />
      <path d="M13.1 7.5L9.4 12H14.6L10.9 16.5" />
    </SubjectSvg>
  );
}

/** Planificación y Control de la Producción: un diagrama de Gantt (barras escalonadas sobre un eje de tiempo). */
export function PlanificacionProduccionIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <SubjectSvg {...props}>
      <path d="M4 4V20H20" />
      <path d="M7 7.5H12" />
      <path d="M10 11.5H16" />
      <path d="M13.5 15.5H18.5" />
    </SubjectSvg>
  );
}

/** Cálculo: una curva con su recta tangente en un punto, sobre los ejes. */
export function CalculoIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <SubjectSvg {...props}>
      <path d="M4 3.5V20H20.5" />
      <path d="M6 17.5C9 17.2 10.6 9 13.2 8.2C15.4 7.6 17.2 10.6 19.6 11.4" />
      <path d="M8.6 6.6L17.6 10.2" strokeOpacity={0.55} />
      <circle cx="13.2" cy="8.4" r="1.25" />
    </SubjectSvg>
  );
}

/** Álgebra Lineal: dos vectores y su suma por la regla del paralelogramo. */
export function AlgebraLinealIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <SubjectSvg {...props}>
      <path d="M4.5 19.5L11 8" />
      <path d="M4.5 19.5L17.5 15.5" />
      <path d="M11 8L19.5 5" strokeOpacity={0.55} />
      <path d="M17.5 15.5L19.5 5" strokeOpacity={0.55} />
      <path d="M4.5 19.5L19.5 5" />
    </SubjectSvg>
  );
}

/** Fundamentos de Informática: pantalla con el indicador de la consola. */
export function FundamentosInformaticaIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <SubjectSvg {...props}>
      <rect x="3" y="4" width="18" height="13" rx="1.5" />
      <path d="M6.5 8l3 2.5-3 2.5M12 13h4.5M9 20.5h6M12 17v3.5" />
    </SubjectSvg>
  );
}

/** Empresa: gráfico de barras creciente dentro de un maletín. */
export function EmpresaIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <SubjectSvg {...props}>
      <rect x="3" y="7.5" width="18" height="12.5" rx="1.8" />
      <path d="M8.5 7.5V5.6A1.6 1.6 0 0 1 10.1 4h3.8a1.6 1.6 0 0 1 1.6 1.6v1.9" />
      <path d="M8 16.8v-2.4M12 16.8v-4M16 16.8v-5.8" />
    </SubjectSvg>
  );
}

/** Mecánica y Termodinámica: péndulo con su arco y un termómetro. */
export function MecanicaTermodinamicaIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <SubjectSvg {...props}>
      <path d="M3 4h9.5M7.8 4 4.9 14.2" />
      <circle cx="4.4" cy="16.2" r="2.1" />
      <path d="M8.6 19.2c1.3-.2 2.5-.7 3.6-1.5" />
      <path d="M16.2 14.3V5.6a1.8 1.8 0 0 1 3.6 0v8.7a3.4 3.4 0 1 1-3.6 0Z" />
      <path d="M18 9.5v7.2" />
    </SubjectSvg>
  );
}

/** Estadística: campana de Gauss con su media y la cola derecha rayada. */
export function EstadisticaIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <SubjectSvg {...props}>
      <path d="M3 19.5H21" />
      <path d="M3.5 17.5C8 17.5 8.2 5 12 5S16 17.5 20.5 17.5" />
      <path d="M12 8V19.5" strokeOpacity={0.55} />
      <path d="M15.4 13.4V19.5M18 16.8V19.5" strokeOpacity={0.55} />
    </SubjectSvg>
  );
}

/** Química: matraz Erlenmeyer con líquido y burbujas. */
export function QuimicaIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <SubjectSvg {...props}>
      <path d="M8.8 3.5H15.2" />
      <path d="M10 3.5V9L4.9 17.8A1.8 1.8 0 0 0 6.5 20.5H17.5A1.8 1.8 0 0 0 19.1 17.8L14 9V3.5" />
      <path d="M7.4 13.5H16.6" strokeOpacity={0.55} />
      <circle cx="10.2" cy="17" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="13.8" cy="16.2" r="0.85" fill="currentColor" stroke="none" />
    </SubjectSvg>
  );
}

/** Métodos Numéricos: un paso de Newton, de la curva a la tangente y al eje. */
export function MetodosNumericosIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <SubjectSvg {...props}>
      <path d="M3 15H21" />
      <path d="M3.5 18.5C12 18 17 12.5 19 3.5" />
      <path d="M18.1 6.8L15.6 15" strokeOpacity={0.55} />
      <path d="M18.1 6.8V15" strokeOpacity={0.55} />
      <circle cx="18.1" cy="6.8" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="15.6" cy="15" r="1.5" fill="currentColor" stroke="none" />
    </SubjectSvg>
  );
}

/** Ondas y Electromagnetismo: una onda que avanza por su eje. */
export function OndasElectromagnetismoIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <SubjectSvg {...props}>
      <path d="M2.5 12H21.5" strokeOpacity={0.55} />
      <path d="M19.4 9.9L21.5 12L19.4 14.1" strokeOpacity={0.55} />
      <path d="M3 12C5.2 1.6 8.3 1.6 10.5 12S15.8 22.4 18 12" />
    </SubjectSvg>
  );
}

/** Expresión Gráfica: pieza en perspectiva isométrica con un escalón. */
export function ExpresionGraficaIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <SubjectSvg {...props}>
      <path d="M4 7.6L11 3.6L15.6 6.2V10.2L20 12.7V16.4L13 20.4L4 15.3Z" />
      <path d="M4 7.6L8.6 10.2L15.6 6.2" />
      <path d="M8.6 10.2V14.2L13 16.7L20 12.7" />
      <path d="M8.6 14.2L15.6 10.2M13 16.7V20.4" />
    </SubjectSvg>
  );
}

export const SUBJECT_ICONS: Record<SubjectKey, SubjectIcon> = {
  matematicas: MatematicasIcon,
  fisica: FisicaIcon,
  tecnologia: TecnologiaIcon,
  dibujo: DibujoIcon,
};

export const UNIVERSITY_SUBJECT_ICONS: Record<string, SubjectIcon> = {
  calculo: CalculoIcon,
  "algebra-lineal": AlgebraLinealIcon,
  "fundamentos-informatica": FundamentosInformaticaIcon,
  empresa: EmpresaIcon,
  "mecanica-termodinamica": MecanicaTermodinamicaIcon,
  estadistica: EstadisticaIcon,
  quimica: QuimicaIcon,
  "metodos-numericos": MetodosNumericosIcon,
  "ondas-electromagnetismo": OndasElectromagnetismoIcon,
  "expresion-grafica": ExpresionGraficaIcon,
  "maquinas-electricas": MaquinasElectricasIcon,
  "planificacion-produccion": PlanificacionProduccionIcon,
};

/** Devuelve el símbolo personalizado de una asignatura universitaria o el birrete por defecto. */
export function getUniversitySubjectIcon(slug: string): SubjectIcon {
  return UNIVERSITY_SUBJECT_ICONS[slug] ?? GraduationCapIcon;
}

/** Componente estático para renderizar el símbolo de una asignatura universitaria dentro de JSX. */
export function UniversitySubjectIcon({
  slug,
  ...props
}: SVGProps<SVGSVGElement> & { slug: string }) {
  return createElement(getUniversitySubjectIcon(slug), props);
}
