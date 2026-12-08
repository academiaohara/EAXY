"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactElement } from "react";
import type { Pt } from "./geometry";
import { BenchDefs, Desk } from "./instruments";
import { useBenchCheck } from "./practice";
import { AMBAR, AZUL, BenchShell, INK, Resultado, SANS, SVG_CLASS, VERDE, type BenchBlock } from "./scenes";
import { MSHEET, MV } from "./scenes-compas";
import { puntero } from "./scenes-trazados";
import { conAyuda, GuiaFallo, useFallos } from "./ayuda-fallos";

/**
 * Práctica del punto en los cuatro diedros: los cuatro puntos se colocan en una misma épura. De cada uno se ve primero el dibujo en el
 * espacio (en perspectiva) y luego **de perfil**, con los dos planos de proyección como líneas; con eso el alumno decide hacia dónde
 * va cada proyección (A'' y A') y las arrastra a la línea de referencia de la épura. La épura conserva los puntos ya colocados.
 */

type Punto = { n: string; cota: number; alej: number; x: number; /** Frase al colocar las dos proyecciones. */ ok: string };
type Config = { escena: "punto-diedros-practica" | "punto-especiales-practica" | "punto-octantes-practica"; puntos: Punto[]; bisectores: boolean; final: string };

const signo = (v: number, pos: string, neg: string, cero: string) => (v > 0 ? pos : v < 0 ? neg : cero);
const dosCuartos = (n: string, cota: number, alej: number, diedro: string): string =>
  `${n} está en el ${diedro} diedro: cota ${signo(cota, "positiva", "negativa", "nula")} y alejamiento ${signo(alej, "positivo", "negativo", "nulo")}.`;

const CUATRO_DIEDROS: Config = {
  escena: "punto-diedros-practica",
  bisectores: false,
  final: "Los cuatro puntos están colocados: cota positiva sobre la L.T. en el alzado, alejamiento positivo debajo en la planta, y al revés cuando son negativos.",
  puntos: [
    { n: "A", cota: 70, alej: 55, x: 375, ok: dosCuartos("A", 70, 55, "primer") },
    { n: "B", cota: 60, alej: -45, x: 435, ok: dosCuartos("B", 60, -45, "segundo") },
    { n: "C", cota: -55, alej: -50, x: 495, ok: dosCuartos("C", -55, -50, "tercer") },
    { n: "D", cota: -50, alej: 60, x: 555, ok: dosCuartos("D", -50, 60, "cuarto") },
  ],
};

const OCTANTES: Config = {
  escena: "punto-octantes-practica",
  bisectores: true,
  final: "Los bisectores parten cada diedro en dos octantes. Para saber en cuál está un punto basta comparar su cota y su alejamiento en valor absoluto: en el primer y cuarto diedro, más alejamiento que cota; en el segundo y tercero, más cota que alejamiento. Esto es lo que se ve en la épura: la proyección más lejos de la L.T.",
  puntos: [
    { n: "B", cota: 40, alej: 70, x: 375, ok: "B está en el primer octante (1.er diedro, bajo el primer bisector): más alejamiento que cota, así que B' queda más lejos de la L.T. que B''." },
    { n: "D", cota: 70, alej: -40, x: 435, ok: "D está en el segundo octante (2.º diedro, sobre el segundo bisector): más cota que alejamiento, así que D'' queda más lejos de la L.T. que D'." },
    { n: "F", cota: -70, alej: -40, x: 495, ok: "F está en el tercer octante (3.er diedro): más cota que alejamiento, y ambos negativos; F'' queda bajo la L.T., más lejos que F'." },
    { n: "H", cota: -40, alej: 70, x: 555, ok: "H está en el cuarto octante (4.º diedro): más alejamiento que cota, y ambas proyecciones quedan bajo la L.T. con H' más lejos." },
  ],
};

const ESPECIALES: Config = {
  escena: "punto-especiales-practica",
  bisectores: true,
  final: "Una cota nula deja la proyección vertical en la L.T.; un alejamiento nulo, la horizontal. En el primer bisector las proyecciones son simétricas respecto de la L.T. y en el segundo coinciden.",
  puntos: [
    { n: "E", cota: 0, alej: 55, x: 360, ok: "E está en el plano horizontal: su cota es nula y E'' queda sobre la L.T." },
    { n: "F", cota: 60, alej: 0, x: 408, ok: "F está en el plano vertical: su alejamiento es nulo y F' queda sobre la L.T." },
    { n: "G", cota: 50, alej: 50, x: 456, ok: "G está en el primer bisector: cota y alejamiento iguales y del mismo signo, así que G'' y G' son simétricas respecto de la L.T." },
    { n: "H", cota: 50, alej: -50, x: 504, ok: "H está en el segundo bisector: cota y alejamiento iguales pero de signo contrario, así que H' y H'' coinciden." },
    { n: "I", cota: 0, alej: 0, x: 552, ok: "I está en la línea de tierra: cota y alejamiento nulos, y sus dos proyecciones caen sobre ella." },
  ],
};

const LT_Y = 190;
const PASO = 5;
const TOL_X = 30;
/** Margen (en unidades de la hoja) con el que se da por buena la distancia a la L.T. */
const TOL_Y = 7;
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

const LT_ICON: Pt = [215, 33];

const pts = (ps: Pt[]) => ps.map((p) => p.join(",")).join(" ");

type Colocada = { v: boolean; h: boolean };

export function PuntoDiedrosPractica({ block }: { block: BenchBlock }) {
  return <PuntosPractica block={block} cfg={CUATRO_DIEDROS} />;
}

export function PuntoOctantesPractica({ block }: { block: BenchBlock }) {
  return <PuntosPractica block={block} cfg={OCTANTES} />;
}

export function PuntoEspecialesPractica({ block }: { block: BenchBlock }) {
  return <PuntosPractica block={block} cfg={ESPECIALES} />;
}

function PuntosPractica({ block, cfg }: { block: BenchBlock; cfg: Config }) {
  const PUNTOS = cfg.puntos;
  const { resultado, finalizar } = useBenchCheck();
  const [idx, setIdx] = useState(0);
  const [perfil, setPerfil] = useState(false);
  const [col, setCol] = useState<Colocada>({ v: false, h: false });
  const [pos, setPos] = useState<Record<"v" | "h", Pt>>({ v: BANDEJA.v, h: BANDEJA.h });
  const [aviso, setAviso] = useState<string | null>(null);
  const [arrastra, setArrastra] = useState<"v" | "h" | null>(null);
  const fallos = useFallos();
  const svgRef = useRef<SVGSVGElement>(null);
  /** Última posición del puntero durante el arrastre (no depende del render: soltar muy deprisa también cuenta). */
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
    if (valor === 0) {
      return clave === "v"
        ? `${nombre} no va ahí: la cota de ${p.n} es nula (está en el plano horizontal), así que ${nombre} cae sobre la L.T.`
        : `${nombre} no va ahí: el alejamiento de ${p.n} es nulo (está en el plano vertical), así que ${nombre} cae sobre la L.T.`;
    }
    if (y === LT_Y || pidioArriba !== arriba) {
      return clave === "v"
        ? `${nombre} no va ahí: la cota de ${p.n} es ${valor > 0 ? "positiva (sobre el plano horizontal)" : "negativa (bajo el plano horizontal)"}. Mira de perfil de qué lado está y colócala ${lado} de la L.T.`
        : `${nombre} no va ahí: el alejamiento de ${p.n} es ${valor > 0 ? "positivo (delante del plano vertical)" : "negativo (detrás del plano vertical)"}. Recuerda que al abatir el plano horizontal lo de delante queda debajo de la L.T. y lo de detrás, encima.`;
    }
    return `${nombre} está del lado correcto, pero a otra distancia: ${clave === "v" ? "la cota" : "el alejamiento"} de ${p.n} es ${abs}. Fíjate en las marcas de la línea de referencia.`;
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
    fallos.reinicia();
  };

  const onDown = (ev: ReactPointerEvent) => {
    if (hecho || arrastra) return;
    const p = puntero(svgRef.current, ev);
    const cand = (["v", "h"] as const)
      .filter((k) => !col[k])
      .map((k) => ({ k, d: Math.hypot(pos[k][0] - p[0], pos[k][1] - p[1]) }))
      .filter((c) => c.d <= GRAB)
      .sort((a, b) => a.d - b.d)[0];
    if (!cand) return;
    if (!perfil) {
      setAviso("Antes de colocarlas, mira el punto de perfil (botón de la izquierda de la hoja): así ves de qué lado de cada plano está.");
      return;
    }
    (ev.currentTarget as Element).setPointerCapture?.(ev.pointerId);
    ultima.current = pos[cand.k];
    setArrastra(cand.k);
    setAviso(null);
  };

  const onMove = (ev: ReactPointerEvent) => {
    if (!arrastra) return;
    const p = puntero(svgRef.current, ev);
    const x = Math.abs(p[0] - actual.x) <= TOL_X ? actual.x : Math.min(Math.max(p[0], 330), 600);
    const nuevo: Pt = [x, Math.min(Math.max(p[1], 60), 362)];
    ultima.current = nuevo;
    setPos((s) => ({ ...s, [arrastra]: nuevo }));
  };

  const onUp = () => {
    const k = arrastra;
    if (!k) return;
    setArrastra(null);
    const [px, py] = ultima.current ?? pos[k];
    const volver = (mensaje: string) => {
      setAviso(conAyuda(mensaje, fallos.falla(k)));
      setPos((s) => ({ ...s, [k]: BANDEJA[k] }));
    };
    if (Math.abs(px - actual.x) > TOL_X) {
      volver("Suelta la proyección sobre la línea de referencia: la perpendicular a la L.T. que pasa por el pie del punto.");
      return;
    }
    const objetivo = k === "v" ? yV(actual) : yH(actual);
    if (Math.abs(py - objetivo) > TOL_Y) {
      volver(avisoSoltar(k, Math.round(py / PASO) * PASO));
      return;
    }
    const nuevo = { ...col, [k]: true };
    setCol(nuevo);
    fallos.acierta(k);
    setPos((s) => ({ ...s, [k]: [actual.x, objetivo] as Pt }));
    if (nuevo.v && nuevo.h) {
      setAviso(actual.ok);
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

  /** Los dos planos bisectores, vistos de perfil como rectas a 45° (solo en la práctica de puntos especiales). */
  const bisectoresPerfil = () =>
    cfg.bisectores ? (
      <g pointerEvents="none">
        <line x1={L(-105, -105)[0]} y1={L(-105, -105)[1]} x2={L(105, 105)[0]} y2={L(105, 105)[1]} stroke="#d9a400" strokeWidth="1.6" strokeDasharray="6 4" />
        <line x1={L(-105, 105)[0]} y1={L(-105, 105)[1]} x2={L(105, -105)[0]} y2={L(105, -105)[1]} stroke="#8e5bd6" strokeWidth="1.6" strokeDasharray="6 4" />
        <text x={L(106, 108)[0]} y={L(106, 108)[1] - 2} fontSize="10.5" fontWeight="700" fill="#b88a00" fontFamily={SANS}>1.er bis.</text>
        <text x={L(-106, 108)[0]} y={L(-106, 108)[1] - 2} textAnchor="end" fontSize="10.5" fontWeight="700" fill="#8e5bd6" fontFamily={SANS}>2.º bis.</text>
      </g>
    ) : null;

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
        {bisectoresPerfil()}
        <circle cx={LC[0]} cy={LC[1]} r="3.5" fill={INK} />
        <text x={LC[0] - 8} y={LC[1] + 15} textAnchor="end" fontSize="11" fontWeight="700" fill={INK} fontFamily={SANS}>L.T.</text>
        <line x1={pt[0]} y1={pt[1]} x2={sobrePV[0]} y2={sobrePV[1]} stroke={AMBAR} strokeWidth="1.8" strokeDasharray="5 3" />
        <line x1={pt[0]} y1={pt[1]} x2={sobrePH[0]} y2={sobrePH[1]} stroke={AZUL} strokeWidth="1.8" strokeDasharray="5 3" />
        {P.alej !== 0 ? (
          <text x={(pt[0] + sobrePV[0]) / 2} y={pt[1] + (P.cota >= 0 ? -7 : 17)} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={AMBAR} fontFamily={SANS}>{`alej. ${Math.abs(P.alej)}`}</text>
        ) : (
          <text x={pt[0] + 10} y={pt[1] + (P.cota > 0 ? 16 : -10)} fontSize="11.5" fontWeight="700" fill={AMBAR} fontFamily={SANS}>alej. 0</text>
        )}
        {P.cota !== 0 ? (
          <text x={pt[0] + (P.alej > 0 ? 8 : -8)} y={(pt[1] + sobrePH[1]) / 2 + 4} textAnchor={P.alej > 0 ? "start" : "end"} fontSize="11.5" fontWeight="700" fill={AZUL} fontFamily={SANS}>{`cota ${Math.abs(P.cota)}`}</text>
        ) : (
          <text x={pt[0] + (P.alej > 0 ? 8 : -8)} y={pt[1] - 22} textAnchor={P.alej > 0 ? "start" : "end"} fontSize="11.5" fontWeight="700" fill={AZUL} fontFamily={SANS}>cota 0</text>
        )}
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
  /** Cambio de vista: dos botones con símbolo (el espacio en perspectiva y el perfil con los planos como líneas). */
  const selector = () => {
    const boton = (x: number, activo: boolean, etiqueta: string, id: string, alPulsar: () => void, icono: ReactElement) => (
      <g
        key={id}
        role="button"
        tabIndex={0}
        aria-label={etiqueta}
        aria-pressed={activo}
        data-testid={id}
        style={{ cursor: "pointer", outline: "none" }}
        onPointerDown={(e) => e.stopPropagation()}
        onClick={alPulsar}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            alPulsar();
          }
        }}
      >
        <title>{etiqueta}</title>
        <rect x={x} y="18" width="38" height="26" rx="7" fill={activo ? "rgba(31,157,85,0.16)" : "rgba(255,255,255,0.65)"} stroke={activo ? VERDE : INK} strokeWidth={activo ? 1.8 : 1} strokeOpacity={activo ? 1 : 0.35} />
        {icono}
      </g>
    );
    const vistaEspacio = (
      <g transform={`translate(${LT_ICON[0]} ${LT_ICON[1]})`} pointerEvents="none">
        <polygon points="-11,5 7,5 12,-2 -6,-2" fill={AMBAR} fillOpacity="0.35" stroke={AMBAR} strokeWidth="1.2" />
        <rect x="-8" y="-11" width="14" height="13" fill={AZUL} fillOpacity="0.3" stroke={AZUL} strokeWidth="1.2" />
      </g>
    );
    const vistaPerfil = (
      <g transform={`translate(${LT_ICON[0] + 40} ${LT_ICON[1] - 2})`} pointerEvents="none">
        <line x1="0" y1="-10" x2="0" y2="10" stroke={AZUL} strokeWidth="2.4" strokeLinecap="round" />
        <line x1="-11" y1="0" x2="11" y2="0" stroke={AMBAR} strokeWidth="2.4" strokeLinecap="round" />
      </g>
    );
    return (
      <g>
        {boton(196, !perfil, "Ver el punto en el espacio", "punto-vista-espacio", () => setPerfil(false), vistaEspacio)}
        {boton(238, perfil, "Mirar el punto de perfil", "punto-vista-perfil", () => setPerfil(true), vistaPerfil)}
      </g>
    );
  };
  const nav = <></>;
  const extra = (
    <div className="flex flex-col gap-2">
      {aviso && !hecho ? (
        <p className={`text-sm ${col.v && col.h ? "font-semibold text-emerald-300" : "text-amber-200"}`} data-testid="bench-aviso">
          {aviso}
        </p>
      ) : null}
      {hecho ? <Resultado ok>{cfg.final}</Resultado> : null}
    </div>
  );
  const accion = hecho ? null : perfil ? `arrastra ${actual.n}'' y ${actual.n}' a la línea de referencia` : "mira el punto y cambia a la vista de perfil";

  return (
    <BenchShell scene={cfg.escena} notes={block.notes} step={Math.min(idx, PUNTOS.length - 1)} setStep={() => undefined} extra={extra} nav={nav} accion={accion} label="Hoja con un punto en el espacio, su vista de perfil y la épura">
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
        {hecho ? null : selector()}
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
            {/* Ayuda por fallos: el tramo de la línea de referencia desde la L.T. hasta la proyección (lado y distancia), y luego el sitio. */}
            {(["v", "h"] as const).map((k) => {
              if (col[k]) return null;
              const y = k === "v" ? yV(actual) : yH(actual);
              const tramo: [Pt, Pt] = Math.abs(y - LT_Y) < 1 ? [[actual.x - 14, LT_Y], [actual.x + 14, LT_Y]] : [[actual.x, LT_Y], [actual.x, y]];
              return <GuiaFallo key={`g${k}`} n={fallos.de(k)} lineas={[tramo]} sitio={[actual.x, y]} testid={`punto-guia-${k}`} />;
            })}
            {col.v || col.h ? <line x1={actual.x} y1={col.v ? yV(actual) : LT_Y} x2={actual.x} y2={col.h ? yH(actual) : LT_Y} stroke={INK} strokeWidth="1" strokeDasharray="4 3" opacity="0.6" /> : null}
            <text x="440" y="352" textAnchor="middle" fontSize="10.5" fill={INK} opacity="0.55" fontFamily={SANS}>proyecciones de {actual.n}</text>
            {(["v", "h"] as const).map((k) => {
              const nombre = k === "v" ? `${actual.n}''` : `${actual.n}'`;
              const color = k === "v" ? AZUL : AMBAR;
              const [x, y] = pos[k];
              const medida = arrastra === k && x === actual.x ? ` · ${Math.round(Math.abs(y - LT_Y) / PASO) * PASO}` : "";
              return (
                <g key={k} data-testid={`punto-asa-${k}`} data-colocada={col[k]} style={{ cursor: col[k] ? "default" : "grab" }}>
                  <circle cx={x} cy={y} r={col[k] ? 4.5 : 8} fill={color} fillOpacity={col[k] ? 1 : 0.9} stroke="#fff" strokeWidth={col[k] ? 0 : 1.5} />
                  <text x={x + (col[k] ? 8 : 12)} y={y + (col[k] ? (k === "v" === yV(actual) < yH(actual) ? -4 : 12) : 5)} fontSize="13" fontWeight="700" fill={color} fontFamily={SANS}>
                    {nombre}
                    {medida}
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
