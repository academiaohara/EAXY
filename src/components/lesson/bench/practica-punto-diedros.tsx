"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactElement } from "react";
import type { Pt } from "./geometry";
import { BenchDefs, Desk } from "./instruments";
import { useBenchCheck } from "./practice";
import { AMBAR, AZUL, BenchShell, INK, Resultado, SANS, SVG_CLASS, VERDE, type BenchBlock } from "./scenes";
import { MSHEET, MV } from "./scenes-compas";
import { puntero } from "./scenes-trazados";

/**
 * Práctica del punto en los cuatro diedros: los cuatro puntos se colocan en una misma épura. De cada uno se ve primero el dibujo en el
 * espacio (en perspectiva) y luego **de perfil**, con los dos planos de proyección como líneas; con eso el alumno decide hacia dónde
 * va cada proyección (A'' y A') y las arrastra a la línea de referencia de la épura. La épura conserva los puntos ya colocados.
 */

type Punto = { n: string; cota: number; alej: number; x: number; diedro: string };
const PUNTOS: Punto[] = [
  { n: "A", cota: 70, alej: 55, x: 375, diedro: "primer" },
  { n: "B", cota: 60, alej: -45, x: 435, diedro: "segundo" },
  { n: "C", cota: -55, alej: -50, x: 495, diedro: "tercer" },
  { n: "D", cota: -50, alej: 60, x: 555, diedro: "cuarto" },
];

const LT_Y = 190;
const PASO = 5;
const TOL_X = 30;
const GRAB = 22;
/** Dónde esperan las dos proyecciones antes de colocarlas. */
const BANDEJA: Record<"v" | "h", Pt> = { v: [400, 330], h: [470, 330] };

/* Vista en el espacio: oblicua, el alejamiento sale hacia delante y a la izquierda. */
const FX = -0.45;
const FY = 0.5;
const E = (x: number, al: number, co: number): Pt => [75 + x + FX * al, 190 + FY * al - co];
/* Vista de perfil: alejamiento a la derecha, cota hacia arriba, centrada en la L.T. */
const LC: Pt = [150, LT_Y];
const L = (al: number, co: number): Pt => [LC[0] + al, LC[1] - co];

const pts = (ps: Pt[]) => ps.map((p) => p.join(",")).join(" ");

type Colocada = { v: boolean; h: boolean };

export function PuntoDiedrosPractica({ block }: { block: BenchBlock }) {
  const { resultado, finalizar } = useBenchCheck();
  const [idx, setIdx] = useState(0);
  const [perfil, setPerfil] = useState(false);
  const [col, setCol] = useState<Colocada>({ v: false, h: false });
  const [pos, setPos] = useState<Record<"v" | "h", Pt>>({ v: BANDEJA.v, h: BANDEJA.h });
  const [aviso, setAviso] = useState<string | null>(null);
  const [arrastra, setArrastra] = useState<"v" | "h" | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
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

  const hecho = resultado !== null || idx >= PUNTOS.length;
  const actual = PUNTOS[Math.min(idx, PUNTOS.length - 1)];
  const yV = (p: Punto) => LT_Y - p.cota;
  const yH = (p: Punto) => LT_Y + p.alej;

  const avisoSoltar = (clave: "v" | "h", y: number): string => {
    const p = actual;
    const nombre = clave === "v" ? `${p.n}''` : `${p.n}'`;
    const valor = clave === "v" ? p.cota : p.alej;
    const abs = Math.abs(valor);
    const arriba = clave === "v" ? valor > 0 : valor < 0;
    const lado = arriba ? "encima" : "debajo";
    const pidioArriba = y < LT_Y;
    if (y === LT_Y || pidioArriba !== arriba) {
      return clave === "v"
        ? `${nombre} no va ahí: la cota de ${p.n} es ${valor > 0 ? "positiva (sobre el plano horizontal)" : "negativa (bajo el plano horizontal)"}. Mira de perfil de qué lado está y colócala ${lado} de la L.T.`
        : `${nombre} no va ahí: el alejamiento de ${p.n} es ${valor > 0 ? "positivo (delante del plano vertical)" : "negativo (detrás del plano vertical)"}. Recuerda que al abatir el plano horizontal lo de delante queda debajo de la L.T. y lo de detrás, encima.`;
    }
    return `${nombre} está del lado correcto, pero a otra distancia: ${clave === "v" ? "la cota" : "el alejamiento"} de ${p.n} es ${abs}. Usa las marcas de la línea de referencia.`;
  };

  const siguiente = () => {
    if (idx + 1 >= PUNTOS.length) {
      setIdx(PUNTOS.length);
      finalizarRef.current();
      return;
    }
    setIdx(idx + 1);
    setPerfil(false);
    setCol({ v: false, h: false });
    setPos({ v: BANDEJA.v, h: BANDEJA.h });
    setAviso(null);
  };

  const onDown = (ev: ReactPointerEvent) => {
    if (hecho) return;
    const p = puntero(svgRef.current, ev);
    const cand = (["v", "h"] as const)
      .filter((k) => !col[k])
      .map((k) => ({ k, d: Math.hypot(pos[k][0] - p[0], pos[k][1] - p[1]) }))
      .filter((c) => c.d <= GRAB)
      .sort((a, b) => a.d - b.d)[0];
    if (!cand) return;
    if (!perfil) {
      setAviso("Antes de colocarlas, pulsa «Mirar de perfil»: así verás el punto respecto a los dos planos.");
      return;
    }
    (ev.currentTarget as Element).setPointerCapture?.(ev.pointerId);
    setArrastra(cand.k);
    setAviso(null);
  };

  const onMove = (ev: ReactPointerEvent) => {
    if (!arrastra) return;
    const p = puntero(svgRef.current, ev);
    setPos((s) => ({ ...s, [arrastra]: [Math.min(Math.max(p[0], 330), 600), Math.min(Math.max(p[1], 60), 362)] as Pt }));
  };

  const onUp = () => {
    const k = arrastra;
    if (!k) return;
    setArrastra(null);
    const [px, py] = pos[k];
    const volver = (mensaje: string) => {
      setAviso(mensaje);
      setPos((s) => ({ ...s, [k]: BANDEJA[k] }));
    };
    if (Math.abs(px - actual.x) > TOL_X) {
      volver("Suelta la proyección sobre la línea de referencia: la perpendicular a la L.T. que pasa por el pie del punto.");
      return;
    }
    const y = Math.round(py / PASO) * PASO;
    const objetivo = k === "v" ? yV(actual) : yH(actual);
    if (y !== objetivo) {
      volver(avisoSoltar(k, y));
      return;
    }
    const nuevo = { ...col, [k]: true };
    setCol(nuevo);
    setPos((s) => ({ ...s, [k]: [actual.x, objetivo] as Pt }));
    if (nuevo.v && nuevo.h) {
      setAviso(`${actual.n} está en el ${actual.diedro} diedro: cota ${actual.cota > 0 ? "positiva" : "negativa"} y alejamiento ${actual.alej > 0 ? "positivo" : "negativo"}.`);
      temporizador.current = window.setTimeout(siguiente, 1700);
    } else {
      setAviso(null);
    }
  };

  const reglaMarcas = () => {
    const marcas: ReactElement[] = [];
    for (let d = -80; d <= 80; d += 10) {
      if (d === 0) continue;
      const largo = d % 20 === 0 ? 7 : 4;
      const y = LT_Y - d;
      marcas.push(<line key={d} x1={actual.x - largo} y1={y} x2={actual.x + largo} y2={y} stroke={INK} strokeWidth="0.8" opacity="0.55" />);
      if (d % 20 === 0) {
        marcas.push(
          <text key={`t${d}`} x={actual.x - 11} y={y + 3} textAnchor="end" fontSize="8.5" fill={INK} opacity="0.55" fontFamily={SANS}>
            {Math.abs(d)}
          </text>,
        );
      }
    }
    return marcas;
  };

  const proyecciones = (p: Punto, tenue: boolean) => (
    <g opacity={tenue ? 0.75 : 1}>
      <line x1={p.x} y1={yV(p)} x2={p.x} y2={yH(p)} stroke={INK} strokeWidth="1" strokeDasharray="4 3" opacity="0.6" />
      <circle cx={p.x} cy={yV(p)} r="4.5" fill={AZUL} />
      <text x={p.x + 8} y={yV(p) + (yV(p) < yH(p) ? -4 : 12)} fontSize="13" fontWeight="700" fill={AZUL} fontFamily={SANS}>{`${p.n}''`}</text>
      <circle cx={p.x} cy={yH(p)} r="4.5" fill={AMBAR} />
      <text x={p.x + 8} y={yH(p) + (yH(p) < yV(p) ? -4 : 12)} fontSize="13" fontWeight="700" fill={AMBAR} fontFamily={SANS}>{`${p.n}'`}</text>
    </g>
  );

  /* ───── Vista en el espacio ───── */
  const espacio = () => {
    const P = actual;
    const pt = E(80, P.alej, P.cota);
    const sobrePV = E(80, 0, P.cota);
    const sobrePH = E(80, P.alej, 0);
    const lt = E(80, 0, 0);
    return (
      <g data-testid="punto-espacio">
        <polygon points={pts([E(0, -90, 0), E(160, -90, 0), E(160, 110, 0), E(0, 110, 0)])} fill={AMBAR} fillOpacity="0.12" stroke={AMBAR} strokeWidth="1.2" />
        <polygon points={pts([E(0, 0, 100), E(160, 0, 100), E(160, 0, -90), E(0, 0, -90)])} fill={AZUL} fillOpacity="0.12" stroke={AZUL} strokeWidth="1.2" />
        <line x1={E(0, 0, 0)[0]} y1={E(0, 0, 0)[1]} x2={E(160, 0, 0)[0]} y2={E(160, 0, 0)[1]} stroke={INK} strokeWidth="2.4" />
        <text x={E(10, 0, 88)[0]} y={E(10, 0, 88)[1]} fontSize="13" fontWeight="700" fill={AZUL} fontFamily={SANS}>PV</text>
        <text x={E(14, 100, 0)[0]} y={E(14, 100, 0)[1] + 4} fontSize="13" fontWeight="700" fill={AMBAR} fontFamily={SANS}>PH</text>
        <text x={E(150, 0, 0)[0] + 4} y={E(150, 0, 0)[1] - 6} fontSize="11" fontWeight="700" fill={INK} fontFamily={SANS}>L.T.</text>
        <line x1={lt[0]} y1={lt[1]} x2={sobrePV[0]} y2={sobrePV[1]} stroke={INK} strokeWidth="1" strokeDasharray="4 3" opacity="0.5" />
        <line x1={lt[0]} y1={lt[1]} x2={sobrePH[0]} y2={sobrePH[1]} stroke={INK} strokeWidth="1" strokeDasharray="4 3" opacity="0.5" />
        <line x1={pt[0]} y1={pt[1]} x2={sobrePV[0]} y2={sobrePV[1]} stroke={AMBAR} strokeWidth="1.6" strokeDasharray="5 3" />
        <line x1={pt[0]} y1={pt[1]} x2={sobrePH[0]} y2={sobrePH[1]} stroke={AZUL} strokeWidth="1.6" strokeDasharray="5 3" />
        <circle cx={pt[0]} cy={pt[1]} r="5.5" fill={VERDE} />
        <text x={pt[0] + 9} y={pt[1] - 6} fontSize="15" fontWeight="800" fill={VERDE} fontFamily={SANS}>{P.n}</text>
      </g>
    );
  };

  /* ───── Vista de perfil ───── */
  const deperfil = () => {
    const P = actual;
    const pt = L(P.alej, P.cota);
    const sobrePV = L(0, P.cota);
    const sobrePH = L(P.alej, 0);
    return (
      <g data-testid="punto-perfil">
        <line x1={L(0, -125)[0]} y1={L(0, -125)[1]} x2={L(0, 125)[0]} y2={L(0, 125)[1]} stroke={AZUL} strokeWidth="3.4" strokeLinecap="round" />
        <line x1={L(-125, 0)[0]} y1={L(-125, 0)[1]} x2={L(125, 0)[0]} y2={L(125, 0)[1]} stroke={AMBAR} strokeWidth="3.4" strokeLinecap="round" />
        <text x={L(8, 122)[0]} y={L(8, 122)[1]} fontSize="13" fontWeight="700" fill={AZUL} fontFamily={SANS}>PV</text>
        <text x={L(112, -14)[0]} y={L(112, -14)[1]} fontSize="13" fontWeight="700" fill={AMBAR} fontFamily={SANS}>PH</text>
        <circle cx={LC[0]} cy={LC[1]} r="3.5" fill={INK} />
        <text x={LC[0] - 8} y={LC[1] + 15} textAnchor="end" fontSize="11" fontWeight="700" fill={INK} fontFamily={SANS}>L.T.</text>
        <line x1={pt[0]} y1={pt[1]} x2={sobrePV[0]} y2={sobrePV[1]} stroke={AMBAR} strokeWidth="1.8" strokeDasharray="5 3" />
        <line x1={pt[0]} y1={pt[1]} x2={sobrePH[0]} y2={sobrePH[1]} stroke={AZUL} strokeWidth="1.8" strokeDasharray="5 3" />
        <text x={(pt[0] + sobrePV[0]) / 2} y={pt[1] + (P.cota > 0 ? -7 : 17)} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={AMBAR} fontFamily={SANS}>{`alej. ${Math.abs(P.alej)}`}</text>
        <text x={pt[0] + (P.alej > 0 ? 8 : -8)} y={(pt[1] + sobrePH[1]) / 2 + 4} textAnchor={P.alej > 0 ? "start" : "end"} fontSize="11.5" fontWeight="700" fill={AZUL} fontFamily={SANS}>{`cota ${Math.abs(P.cota)}`}</text>
        <circle cx={pt[0]} cy={pt[1]} r="5.5" fill={VERDE} />
        <text x={pt[0] + (P.alej > 0 ? 9 : -9)} y={pt[1] + (P.cota > 0 ? -9 : 19)} textAnchor={P.alej > 0 ? "start" : "end"} fontSize="15" fontWeight="800" fill={VERDE} fontFamily={SANS}>{P.n}</text>
      </g>
    );
  };

  /* Al acabar: los cuatro puntos de perfil, uno en cada diedro. */
  const resumen = () => (
    <g data-testid="punto-resumen">
      <line x1={L(0, -125)[0]} y1={L(0, -125)[1]} x2={L(0, 125)[0]} y2={L(0, 125)[1]} stroke={AZUL} strokeWidth="3.4" strokeLinecap="round" />
      <line x1={L(-125, 0)[0]} y1={L(-125, 0)[1]} x2={L(125, 0)[0]} y2={L(125, 0)[1]} stroke={AMBAR} strokeWidth="3.4" strokeLinecap="round" />
      <text x={L(8, 122)[0]} y={L(8, 122)[1]} fontSize="13" fontWeight="700" fill={AZUL} fontFamily={SANS}>PV</text>
      <text x={L(112, -14)[0]} y={L(112, -14)[1]} fontSize="13" fontWeight="700" fill={AMBAR} fontFamily={SANS}>PH</text>
      {PUNTOS.map((p) => (
        <g key={p.n}>
          <circle cx={L(p.alej, p.cota)[0]} cy={L(p.alej, p.cota)[1]} r="5.5" fill={VERDE} />
          <text x={L(p.alej, p.cota)[0] + (p.alej > 0 ? 9 : -9)} y={L(p.alej, p.cota)[1] + (p.cota > 0 ? -8 : 18)} textAnchor={p.alej > 0 ? "start" : "end"} fontSize="15" fontWeight="800" fill={VERDE} fontFamily={SANS}>{p.n}</text>
        </g>
      ))}
    </g>
  );

  const completos = hecho ? PUNTOS : PUNTOS.slice(0, idx);
  const nav = (
    <button
      type="button"
      onClick={() => setPerfil((v) => !v)}
      disabled={hecho}
      data-testid="punto-vista"
      className="inline-flex items-center gap-1 rounded-lg border border-[color:var(--stage-border,#3d4f66)] px-3 py-1.5 text-sm font-semibold text-[color:var(--stage-ink,#fff)] hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-35"
    >
      {perfil ? "Ver en el espacio" : "Mirar de perfil"}
    </button>
  );
  const extra = (
    <div className="flex flex-col gap-2">
      {aviso && !hecho ? (
        <p className={`text-sm ${col.v && col.h ? "font-semibold text-emerald-300" : "text-amber-200"}`} data-testid="bench-aviso">
          {aviso}
        </p>
      ) : null}
      {hecho ? <Resultado ok>Los cuatro puntos están colocados: cota positiva sobre la L.T. en el alzado, alejamiento positivo debajo en la planta, y al revés cuando son negativos.</Resultado> : null}
    </div>
  );
  const accion = hecho ? null : perfil ? `arrastra ${actual.n}'' y ${actual.n}' a la línea de referencia` : "mira el punto y pulsa «Mirar de perfil»";

  return (
    <BenchShell scene="punto-diedros-practica" notes={block.notes} step={Math.min(idx, PUNTOS.length - 1)} setStep={() => undefined} extra={extra} nav={nav} accion={accion} label="Hoja con un punto en el espacio, su vista de perfil y la épura">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${MV.w} ${MV.h}`}
        className={`${SVG_CLASS} touch-none select-none`}
        role="group"
        aria-label="Hoja con un punto en el espacio, su vista de perfil y la épura"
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
        <text x="28" y="34" fontSize="13" fontWeight="700" fill={INK} opacity="0.7" fontFamily={SANS}>{hecho || perfil ? "De perfil" : "En el espacio"}</text>
        <text x="338" y="34" fontSize="13" fontWeight="700" fill={INK} opacity="0.7" fontFamily={SANS}>Épura</text>
        <line x1="316" y1="24" x2="316" y2="356" stroke={INK} strokeWidth="1" opacity="0.2" />
        {hecho ? resumen() : perfil ? deperfil() : espacio()}
        {/* Épura */}
        <line x1="330" y1={LT_Y} x2="598" y2={LT_Y} stroke={INK} strokeWidth="2.2" />
        <text x="338" y={LT_Y + 15} fontSize="11" fontWeight="700" fill={INK} fontFamily={SANS}>L.T.</text>
        {completos.map((p) => (
          <g key={p.n}>{proyecciones(p, true)}</g>
        ))}
        {hecho ? null : (
          <g>
            <line x1={actual.x} y1="88" x2={actual.x} y2="292" stroke={INK} strokeWidth="1" strokeDasharray="2 4" opacity="0.5" />
            {reglaMarcas()}
            {col.v || col.h ? <line x1={actual.x} y1={col.v ? yV(actual) : LT_Y} x2={actual.x} y2={col.h ? yH(actual) : LT_Y} stroke={INK} strokeWidth="1" strokeDasharray="4 3" opacity="0.6" /> : null}
            <text x="440" y="352" textAnchor="middle" fontSize="10.5" fill={INK} opacity="0.55" fontFamily={SANS}>proyecciones de {actual.n}</text>
            {(["v", "h"] as const).map((k) => {
              const nombre = k === "v" ? `${actual.n}''` : `${actual.n}'`;
              const color = k === "v" ? AZUL : AMBAR;
              const [x, y] = pos[k];
              return (
                <g key={k} data-testid={`punto-asa-${k}`} data-colocada={col[k]} style={{ cursor: col[k] ? "default" : "grab" }}>
                  <circle cx={x} cy={y} r={col[k] ? 4.5 : 8} fill={color} fillOpacity={col[k] ? 1 : 0.9} stroke="#fff" strokeWidth={col[k] ? 0 : 1.5} />
                  <text x={x + (col[k] ? 8 : 12)} y={y + (col[k] ? (k === "v" === yV(actual) < yH(actual) ? -4 : 12) : 5)} fontSize="13" fontWeight="700" fill={color} fontFamily={SANS}>
                    {nombre}
                  </text>
                </g>
              );
            })}
          </g>
        )}
      </svg>
    </BenchShell>
  );
}
