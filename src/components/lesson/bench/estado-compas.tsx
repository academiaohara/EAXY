"use client";

/**
 * Indicador del estado del compás en una esquina de la hoja: pinchando (se clava la punta seca), abriendo (se elige la
 * abertura) y dibujando (la mina traza el arco). El estado activo se resalta y lleva su nombre.
 */
export type EstadoCompasId = "pinchando" | "abriendo" | "dibujando";

const ESTADOS: { id: EstadoCompasId; nombre: string }[] = [
  { id: "pinchando", nombre: "Pinchando" },
  { id: "abriendo", nombre: "Abriendo" },
  { id: "dibujando", nombre: "Dibujando" },
];

/** Iconos de 24 × 24 (trazo, sin relleno salvo detalles). */
function Icono({ id }: { id: EstadoCompasId }) {
  if (id === "pinchando") {
    // aguja que se clava en un punto
    return (
      <g>
        <path d="M12 3 V13" />
        <path d="M9.6 12 L12 18 L14.4 12 Z" fill="currentColor" />
        <path d="M5.5 21 H18.5" />
        <circle cx="12" cy="21" r="1.4" fill="currentColor" stroke="none" />
      </g>
    );
  }
  if (id === "abriendo") {
    // dos patas que se separan desde la bisagra
    return (
      <g>
        <path d="M12 4 L5.5 20" />
        <path d="M12 4 L18.5 20" />
        <path d="M8.6 13.2 Q12 15.4 15.4 13.2" />
        <circle cx="12" cy="4" r="1.6" fill="currentColor" stroke="none" />
      </g>
    );
  }
  // arco que se va dibujando, con la mina al final
  return (
    <g>
      <path d="M3.5 18 C6.5 8, 14 5, 19 8.5" />
      <circle cx="19.5" cy="9" r="2" fill="currentColor" stroke="none" />
    </g>
  );
}

/** Ancho del panel (para colocarlo pegado a una esquina de la hoja). */
export const ANCHO_ESTADO_COMPAS = 92;

/**
 * `x`, `y`: esquina superior izquierda del panel (coordenadas de la hoja). `estado`: el activo (o `null` si ahora no se
 * usa el compás). `activo`: el alumno está arrastrando en este momento (el icono pulsa).
 */
export function EstadoCompas({ x, y, estado }: { x: number; y: number; estado: EstadoCompasId | null; activo?: boolean }) {
  const nombre = ESTADOS.find((e) => e.id === estado)?.nombre ?? "";
  const W = ANCHO_ESTADO_COMPAS;
  return (
    <g transform={`translate(${x} ${y})`} data-testid="bench-estado-compas" data-estado={estado ?? "ninguno"} pointerEvents="none">
      <title>{nombre}</title>
      <rect width={W} height="28" rx="14" fill="#1b2433" fillOpacity="0.86" stroke="#3d4f66" strokeWidth="1" />
      {ESTADOS.map((e, i) => {
        const on = e.id === estado;
        const cx = 16 + i * 30;
        return (
          <g key={e.id} transform={`translate(${cx} 14)`} data-estado-icono={e.id} data-activo={on}>
            {on ? <circle r="11" fill="#ffd866" /> : null}
            <g transform="translate(-7.5 -7.5) scale(0.62)" fill="none" stroke={on ? "#1b2433" : "#8b97a8"} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" color={on ? "#1b2433" : "#8b97a8"}>
              <Icono id={e.id} />
            </g>
          </g>
        );
      })}
    </g>
  );
}
