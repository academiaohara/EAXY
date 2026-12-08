"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import type { Pt } from "./geometry";
import { BenchDefs, Desk } from "./instruments";
import { useBenchCheck } from "./practice";
import { AMBAR, AZUL, BenchShell, INK, Resultado, SANS, SVG_CLASS, VERDE, type BenchBlock } from "./scenes";
import { MSHEET, MV } from "./scenes-compas";
import { puntero } from "./scenes-trazados";
import { COLOR_GUIA, conAyuda, FALLOS_GUIA, GuiaFallo, useFallos } from "./ayuda-fallos";

/**
 * Práctica de las trazas de un plano: se da el vértice N sobre la L.T. y el alumno arrastra los extremos de las dos trazas
 * (α₁ en el plano horizontal, bajo la L.T.; α₂ en el vertical, sobre ella) para que el plano sea de un tipo dado.
 */

const LT_Y = 190;
const N: Pt = [330, LT_Y];
const SNAP = 9;
const GRAB = 20;

type Tipo = "oblicuo" | "proyectante-h" | "proyectante-v";
type Caso = { n: string; tipo: Tipo; pide: string; ok: string };

const CASOS: Caso[] = [
  { n: "α", tipo: "oblicuo", pide: "plano oblicuo que pasa por N", ok: "Un plano oblicuo tiene las dos trazas oblicuas a la L.T. y se cortan en N, sobre ella." },
  { n: "β", tipo: "proyectante-h", pide: "plano proyectante horizontal (perpendicular al plano horizontal)", ok: "Perpendicular al plano horizontal: su traza vertical β₂ es perpendicular a la L.T. y la horizontal β₁ es cualquiera; todos sus puntos se proyectan en β₁." },
  { n: "γ", tipo: "proyectante-v", pide: "plano proyectante vertical (perpendicular al plano vertical)", ok: "Perpendicular al plano vertical: su traza horizontal γ₁ es perpendicular a la L.T. y la vertical γ₂ es cualquiera; todos sus puntos se proyectan en γ₂." },
];

type Clave = "h" | "v";
const BANDEJA: Record<Clave, Pt> = { h: [90, 335], v: [150, 335] };

/** Comprueba la posición soltada del extremo de la traza `k` (h: α₁, v: α₂). */
const revisa = (caso: Caso, k: Clave, q: Pt): string | null => {
  const nombre = k === "h" ? `${caso.n}₁` : `${caso.n}₂`;
  if (k === "h" && q[1] < LT_Y + 40) return `${nombre} es la traza en el plano horizontal: va debajo de la L.T. (la parte de delante del plano horizontal).`;
  if (k === "v" && q[1] > LT_Y - 40) return `${nombre} es la traza en el plano vertical: va encima de la L.T.`;
  const dx = Math.abs(q[0] - N[0]);
  const perpendicular = (caso.tipo === "proyectante-h" && k === "v") || (caso.tipo === "proyectante-v" && k === "h");
  if (perpendicular) return dx > SNAP ? `${nombre} tiene que ser perpendicular a la L.T.: súbela o bájala justo por encima o por debajo de N.` : null;
  return dx < 30 ? `${nombre} tiene que ser oblicua a la L.T.: separa su extremo de la vertical de N.` : null;
};

/** Si la traza `k` del caso es perpendicular a la L.T. */
const esPerpendicular = (caso: Caso, k: Clave) => (caso.tipo === "proyectante-h" && k === "v") || (caso.tipo === "proyectante-v" && k === "h");

/** Guía tras varios fallos: la perpendicular por N (traza perpendicular) o un abanico de trazas oblicuas válidas. */
const guiaTraza = (caso: Caso, k: Clave): { lineas: [Pt, Pt][]; sitio?: Pt; abanico: boolean } => {
  const signo = k === "h" ? 1 : -1;
  if (esPerpendicular(caso, k)) return { lineas: [[N, [N[0], LT_Y + signo * 150]]], sitio: [N[0], LT_Y + signo * 110], abanico: false };
  return { lineas: [-130, 120, 190].map((dx) => [N, [N[0] + dx, LT_Y + signo * 110]] as [Pt, Pt]), abanico: true };
};

export function PlanoTrazasPractica({ block }: { block: BenchBlock }) {
  const { resultado, finalizar } = useBenchCheck();
  const [idx, setIdx] = useState(0);
  const [pos, setPos] = useState<Record<Clave, Pt>>({ ...BANDEJA });
  const [col, setCol] = useState<Record<Clave, boolean>>({ h: false, v: false });
  const [aviso, setAviso] = useState<string | null>(null);
  const [arrastra, setArrastra] = useState<Clave | null>(null);
  const fallos = useFallos();
  const svgRef = useRef<SVGSVGElement>(null);
  const ultima = useRef<Pt | null>(null);
  const temporizador = useRef<number | null>(null);
  const finalizarRef = useRef(finalizar);
  useEffect(() => {
    finalizarRef.current = finalizar;
  }, [finalizar]);
  useEffect(
    () => () => {
      if (temporizador.current !== null) window.clearTimeout(temporizador.current);
    },
    [],
  );

  const hecho = resultado !== null || idx >= CASOS.length;
  const caso = CASOS[Math.min(idx, CASOS.length - 1)];
  const completa = col.h && col.v;

  const siguiente = () => {
    if (idx + 1 >= CASOS.length) {
      setIdx(CASOS.length);
      finalizarRef.current();
      return;
    }
    setIdx(idx + 1);
    setPos({ ...BANDEJA });
    setCol({ h: false, v: false });
    setAviso(null);
    fallos.reinicia();
  };

  const onDown = (ev: ReactPointerEvent) => {
    if (hecho || arrastra) return;
    const q = puntero(svgRef.current, ev);
    const cand = (["h", "v"] as const)
      .filter((k) => !col[k])
      .map((k) => ({ k, d: Math.hypot(pos[k][0] - q[0], pos[k][1] - q[1]) }))
      .filter((c) => c.d <= GRAB)
      .sort((a, b) => a.d - b.d)[0];
    if (!cand) return;
    (ev.currentTarget as Element).setPointerCapture?.(ev.pointerId);
    ultima.current = pos[cand.k];
    setArrastra(cand.k);
    setAviso(null);
  };

  const onMove = (ev: ReactPointerEvent) => {
    if (!arrastra) return;
    const q = puntero(svgRef.current, ev);
    let x = Math.min(Math.max(q[0], 40), 590);
    if (Math.abs(x - N[0]) <= 6) x = N[0];
    const nuevo: Pt = [x, Math.min(Math.max(q[1], 50), 362)];
    ultima.current = nuevo;
    setPos((s) => ({ ...s, [arrastra]: nuevo }));
  };

  const onUp = () => {
    const k = arrastra;
    if (!k) return;
    setArrastra(null);
    const q = ultima.current ?? pos[k];
    const problema = revisa(caso, k, q);
    if (problema) {
      const n = fallos.falla(k);
      const g = guiaTraza(caso, k);
      setAviso(g.abanico && n >= FALLOS_GUIA ? `${problema} Te marco varias trazas posibles: vale cualquiera, la inclinación la eliges tú.` : conAyuda(problema, n));
      setPos((s) => ({ ...s, [k]: BANDEJA[k] }));
      return;
    }
    const nuevo = { ...col, [k]: true };
    setCol(nuevo);
    fallos.acierta(k);
    setPos((s) => ({ ...s, [k]: q }));
    if (nuevo.h && nuevo.v) {
      setAviso(caso.ok);
      temporizador.current = window.setTimeout(siguiente, 2600);
    } else {
      setAviso(null);
    }
  };

  /** Traza desde N hasta el extremo, prolongada un poco más. */
  const traza = (q: Pt, color: string, nombre: string) => {
    const dx = q[0] - N[0];
    const dy = q[1] - N[1];
    const f = 1.35;
    const fin: Pt = [N[0] + dx * f, N[1] + dy * f];
    return (
      <g>
        <line x1={N[0]} y1={N[1]} x2={fin[0]} y2={fin[1]} stroke={color} strokeWidth="2.2" />
        <text x={fin[0] + (dx >= 0 ? 6 : -6)} y={fin[1] + (dy < 0 ? -2 : 12)} textAnchor={dx >= 0 ? "start" : "end"} fontSize="14" fontWeight="800" fill={color} fontFamily={SANS}>{nombre}</text>
      </g>
    );
  };

  const extra = (
    <div className="flex flex-col gap-2">
      {aviso && !hecho ? (
        <p className={`text-sm ${completa ? "font-semibold text-emerald-300" : "text-amber-200"}`} data-testid="bench-aviso">
          {aviso}
        </p>
      ) : null}
      {hecho ? <Resultado ok>{"Un plano oblicuo tiene las dos trazas oblicuas; si es perpendicular a un plano de proyección, la traza del otro plano es perpendicular a la L.T."}</Resultado> : null}
    </div>
  );
  const accion = hecho || completa ? null : `arrastra ${caso.n}₁ y ${caso.n}₂ para dibujar el ${caso.pide}`;

  return (
    <BenchShell scene="plano-trazas-practica" notes={block.notes} step={Math.min(idx, CASOS.length - 1)} setStep={() => undefined} extra={extra} nav={<></>} accion={accion} label="Hoja con el vértice de un plano y dos trazas por colocar">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${MV.w} ${MV.h}`}
        className={`${SVG_CLASS} touch-none select-none`}
        role="group"
        aria-label="Hoja con el vértice de un plano y dos trazas por colocar"
        data-testid="bench-practica"
        data-idx={idx}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        style={{ cursor: arrastra ? "grabbing" : "default", outline: "none" }}
      >
        <BenchDefs />
        <Desk w={MV.w} h={MV.h} sheet={MSHEET} />
        {/* Las dos mitades de la hoja: arriba el plano vertical (α₂), abajo el horizontal abatido (α₁). */}
        {hecho ? null : (
          <g pointerEvents="none" data-testid="plano-zonas">
            <rect x="20" y="48" width="580" height={LT_Y - 48} fill={AZUL} opacity={arrastra === "v" ? 0.1 : 0.04} />
            <rect x="20" y={LT_Y} width="580" height={360 - LT_Y} fill={AMBAR} opacity={arrastra === "h" ? 0.12 : 0.05} />
            <text x="590" y="64" textAnchor="end" fontSize="11.5" fontWeight="700" fill={AZUL} opacity="0.85" fontFamily={SANS}>{`Plano vertical: aquí va ${caso.n}₂`}</text>
            <text x="590" y="352" textAnchor="end" fontSize="11.5" fontWeight="700" fill={AMBAR} opacity="0.9" fontFamily={SANS}>{`Plano horizontal: aquí va ${caso.n}₁`}</text>
          </g>
        )}
        <line x1="30" y1={LT_Y} x2="600" y2={LT_Y} stroke={INK} strokeWidth="2.2" />
        <text x="34" y={LT_Y + 15} fontSize="11" fontWeight="700" fill={INK} fontFamily={SANS}>L.T.</text>
        {hecho ? null : (
          <g>
            {completa
              ? null
              : (["h", "v"] as const).map((k) => {
                  if (col[k]) return null;
                  const g = guiaTraza(caso, k);
                  if (!g.abanico) return <GuiaFallo key={`g${k}`} n={fallos.de(k)} lineas={g.lineas} sitio={g.sitio} testid={`plano-guia-${k}`} />;
                  if (fallos.de(k) < FALLOS_GUIA) return null;
                  return (
                    <g key={`g${k}`} data-testid={`plano-guia-${k}`} data-abanico="true" pointerEvents="none">
                      {g.lineas.map(([a, b], i) => (
                        <g key={i}>
                          <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={COLOR_GUIA} strokeWidth="2.4" strokeDasharray="6 4" opacity="0.85" />
                          <circle cx={b[0]} cy={b[1]} r="6" fill={COLOR_GUIA} fillOpacity="0.35" stroke={COLOR_GUIA} strokeWidth="1.5" />
                        </g>
                      ))}
                      <text x={g.lineas[0][1][0] - 10} y={g.lineas[0][1][1] + 4} textAnchor="end" fontSize="11" fontWeight="700" fill="#b7791f" fontFamily={SANS}>vale cualquiera</text>
                    </g>
                  );
                })}
            {/* Traza elástica: mientras se arrastra, la traza sale de N hasta el puntero. */}
            {arrastra ? <line x1={N[0]} y1={N[1]} x2={pos[arrastra][0]} y2={pos[arrastra][1]} stroke={arrastra === "v" ? AZUL : AMBAR} strokeWidth="2" strokeDasharray="6 4" opacity="0.75" /> : null}
            <text x="40" y="34" fontSize="13" fontWeight="700" fill={INK} opacity="0.7" fontFamily={SANS}>{`Dibuja el ${caso.pide}`}</text>
            {completa ? (
              <g>
                {traza(pos.v, AZUL, `${caso.n}₂`)}
                {traza(pos.h, AMBAR, `${caso.n}₁`)}
              </g>
            ) : (
              (["h", "v"] as const).map((k) => {
                const [x, y] = pos[k];
                const color = k === "v" ? AZUL : AMBAR;
                return (
                  <g key={k} data-testid={`plano-asa-${k}`} data-colocada={col[k]} style={{ cursor: col[k] ? "default" : "grab" }}>
                    {col[k] ? <line x1={N[0]} y1={N[1]} x2={x} y2={y} stroke={color} strokeWidth="2" opacity="0.7" /> : null}
                    <circle cx={x} cy={y} r={col[k] ? 4.5 : 8} fill={color} fillOpacity={col[k] ? 1 : 0.9} stroke="#fff" strokeWidth={col[k] ? 0 : 1.5} />
                    <text x={x + (col[k] ? 8 : 12)} y={y + 5} fontSize="13" fontWeight="700" fill={color} fontFamily={SANS}>{k === "v" ? `${caso.n}₂` : `${caso.n}₁`}</text>
                  </g>
                );
              })
            )}
            <circle cx={N[0]} cy={N[1]} r="4.5" fill={VERDE} />
            <text x={N[0] + 8} y={N[1] - 8} fontSize="13" fontWeight="800" fill={VERDE} fontFamily={SANS}>N</text>
          </g>
        )}
      </svg>
    </BenchShell>
  );
}
