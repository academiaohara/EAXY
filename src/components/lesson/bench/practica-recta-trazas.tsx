"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import type { Pt } from "./geometry";
import { BenchDefs, Desk } from "./instruments";
import { useBenchCheck } from "./practice";
import { AMBAR, AZUL, BenchShell, INK, Resultado, SANS, SVG_CLASS, type BenchBlock } from "./scenes";
import { MSHEET, MV } from "./scenes-compas";
import { puntero } from "./scenes-trazados";
import { conAyuda, GuiaFallo, referencia, useFallos } from "./ayuda-fallos";

/**
 * Práctica de las trazas de una recta: se ve la recta ya dibujada en la épura (r' y r'') y el alumno arrastra las cuatro proyecciones de
 * sus trazas a su sitio, en dos pasos: primero las dos que caen en la L.T. (H'' y V') y después las que salen a partir de ellas (H' y V'').
 * La traza horizontal H está en el PH (H'' en la L.T., H' sobre r') y la vertical V en el PV (V' en la L.T., V'' sobre r'').
 */

const LT_Y = 190;
const ACOGE = 12;
const GRAB = 20;

type Recta = {
  n: string;
  /** Nombres de los dos puntos dados. */
  pn: [string, string];
  /** Dos puntos de la recta: [x, cota, alejamiento]. */
  a: [number, number, number];
  b: [number, number, number];
  /** Frase al acabar. */
  ok: string;
};

const R: Recta = { n: "r", pn: ["A", "B"], a: [180, 40, 30], b: [280, 10, 80], ok: "r atraviesa el 1.er diedro entre sus trazas: H' queda bajo la L.T. (delante del vertical) y V'' sobre ella (sobre el horizontal)." };
const S: Recta = { n: "s", pn: ["C", "D"], a: [200, 60, -20], b: [300, 20, -60], ok: "s atraviesa el 2.º diedro entre sus trazas: H' y V'' quedan los dos sobre la L.T. (detrás del vertical y sobre el horizontal)." };

type Clave = "Hv" | "Hp" | "Vp" | "Vv";
const NOMBRE: Record<Clave, string> = { Hv: "H''", Hp: "H'", Vp: "V'", Vv: "V''" };
const COLOR: Record<Clave, string> = { Hv: AZUL, Hp: AMBAR, Vp: AMBAR, Vv: AZUL };
/** Cada paso pide dos trazas: primero las de la L.T., después las que salen de ellas. */
const FASES: Clave[][] = [["Hv", "Vp"], ["Hp", "Vv"]];
const bandeja = (i: number): Pt => [80 + i * 60, 336];

/** Rectas en la épura: r'' (alzado) y r' (planta) como y(x). */
const alzado = (r: Recta) => (x: number) => {
  const [x1, c1] = [r.a[0], r.a[1]];
  const [x2, c2] = [r.b[0], r.b[1]];
  return LT_Y - (c1 + ((c2 - c1) * (x - x1)) / (x2 - x1));
};
const planta = (r: Recta) => (x: number) => {
  const [x1, a1] = [r.a[0], r.a[2]];
  const [x2, a2] = [r.b[0], r.b[2]];
  return LT_Y + a1 + ((a2 - a1) * (x - x1)) / (x2 - x1);
};

/** Posición correcta de cada traza. */
const objetivos = (r: Recta): Record<Clave, Pt> => {
  const fa = alzado(r);
  const fp = planta(r);
  const xH = r.a[0] + ((0 - r.a[1]) * (r.b[0] - r.a[0])) / (r.b[1] - r.a[1]);
  const xV = r.a[0] + ((0 - r.a[2]) * (r.b[0] - r.a[0])) / (r.b[2] - r.a[2]);
  return { Hv: [xH, LT_Y], Hp: [xH, fp(xH)], Vp: [xV, LT_Y], Vv: [xV, fa(xV)] };
};

/** Tramo de la recta que cabe en la hoja (sin salirse por arriba ni por abajo). */
const tramo = (f: (x: number) => number): [number, number] => {
  let x1 = 60;
  let x2 = 560;
  while (x1 < x2 && (f(x1) < 56 || f(x1) > 340)) x1 += 2;
  while (x2 > x1 && (f(x2) < 56 || f(x2) > 340)) x2 -= 2;
  return [x1, x2];
};

export function RectaTrazasPractica({ block }: { block: BenchBlock }) {
  return <TrazasPractica block={block} recta={R} escena="recta-trazas-practica" />;
}

export function RectaTrazas2Practica({ block }: { block: BenchBlock }) {
  return <TrazasPractica block={block} recta={S} escena="recta-trazas-2-practica" />;
}

function TrazasPractica({ block, recta: r, escena }: { block: BenchBlock; recta: Recta; escena: "recta-trazas-practica" | "recta-trazas-2-practica" }) {
  const { resultado, finalizar } = useBenchCheck();
  const [fase, setFase] = useState(0);
  const [terminada, setTerminada] = useState(false);
  const [pos, setPos] = useState<Partial<Record<Clave, Pt>>>({});
  const [col, setCol] = useState<Record<Clave, boolean>>({ Hv: false, Hp: false, Vp: false, Vv: false });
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

  const hecho = resultado !== null || terminada;
  const obj = objetivos(r);
  const activas = FASES[Math.min(fase, FASES.length - 1)];
  const colV: Record<Clave, boolean> = hecho ? { Hv: true, Hp: true, Vp: true, Vv: true } : col;
  const posDe = (k: Clave, i: number): Pt => (hecho ? obj[k] : (pos[k] ?? bandeja(i)));

  const ayuda = (k: Clave, y: number): string => {
    const sobreLT = k === "Hv" || k === "Vp";
    if (sobreLT) {
      return Math.abs(y - LT_Y) > ACOGE
        ? `${NOMBRE[k]} no va ahí: ${k === "Hv" ? "H está en el plano horizontal, su cota es nula" : "V está en el plano vertical, su alejamiento es nulo"}, así que ${NOMBRE[k]} está en la L.T.`
        : `${NOMBRE[k]} está en la L.T., pero no donde ${k === "Hv" ? `${r.n}''` : `${r.n}'`} la corta.`;
    }
    return k === "Hp"
      ? `H' va sobre ${r.n}', en la misma perpendicular a la L.T. que H''.`
      : `V'' va sobre ${r.n}'', en la misma perpendicular a la L.T. que V'.`;
  };

  const onDown = (ev: ReactPointerEvent) => {
    if (hecho || arrastra) return;
    const p = puntero(svgRef.current, ev);
    const cand = activas
      .map((k, i) => ({ k, p: posDe(k, i) }))
      .filter((c) => !col[c.k])
      .map((c) => ({ k: c.k, p: c.p, d: Math.hypot(c.p[0] - p[0], c.p[1] - p[1]) }))
      .filter((c) => c.d <= GRAB)
      .sort((a, b) => a.d - b.d)[0];
    if (!cand) return;
    (ev.currentTarget as Element).setPointerCapture?.(ev.pointerId);
    ultima.current = cand.p;
    setArrastra(cand.k);
    setAviso(null);
  };

  const onMove = (ev: ReactPointerEvent) => {
    if (!arrastra) return;
    const p = puntero(svgRef.current, ev);
    const t = obj[arrastra];
    const nuevo: Pt = [Math.min(Math.max(p[0], 40), 590), Math.min(Math.max(p[1], 50), 362)];
    /* Imán suave: si queda muy cerca de su sitio, se pega. */
    const pega = Math.hypot(nuevo[0] - t[0], nuevo[1] - t[1]) <= 6;
    const q: Pt = pega ? t : nuevo;
    ultima.current = q;
    setPos((s) => ({ ...s, [arrastra]: q }));
  };

  const onUp = () => {
    const k = arrastra;
    if (!k) return;
    setArrastra(null);
    const [px, py] = ultima.current ?? posDe(k, activas.indexOf(k));
    const t = obj[k];
    if (Math.hypot(px - t[0], py - t[1]) > ACOGE) {
      setAviso(conAyuda(ayuda(k, py), fallos.falla(k)));
      setPos((s) => {
        const copia = { ...s };
        delete copia[k];
        return copia;
      });
      return;
    }
    const nuevo = { ...col, [k]: true };
    setCol(nuevo);
    fallos.acierta(k);
    setPos((s) => ({ ...s, [k]: t }));
    if (activas.every((c) => nuevo[c])) {
      if (fase === 0) {
        setAviso(`Ya tienes dos trazas en la L.T. Ahora las que salen a partir de ellas: H' sobre ${r.n}' y V'' sobre ${r.n}''.`);
        temporizador.current = window.setTimeout(() => {
          setFase(1);
          setAviso(null);
        }, 1600);
      } else {
        setAviso(r.ok);
        setTerminada(true);
        finalizarRef.current();
      }
    } else {
      setAviso(null);
    }
  };

  /** Trozo dado de la recta (sólido) y su prolongación hasta los bordes (tenue); el nombre va en medio del trozo dado. */
  const linea = (f: (x: number) => number, color: string, nombre: string, arriba: boolean) => {
    const [x1, x2] = tramo(f);
    const s1 = Math.max(x1, r.a[0] - 45);
    const s2 = Math.min(x2, r.b[0] + 45);
    const xm = (r.a[0] + r.b[0]) / 2;
    return (
      <g>
        <line x1={x1} y1={f(x1)} x2={x2} y2={f(x2)} stroke={color} strokeWidth="1.2" strokeDasharray="6 4" opacity="0.55" />
        <line x1={s1} y1={f(s1)} x2={s2} y2={f(s2)} stroke={color} strokeWidth="2" />
        <text x={xm} y={f(xm) + (arriba ? -11 : 19)} textAnchor="middle" fontSize="14" fontWeight="800" fill={color} fontFamily={SANS}>{nombre}</text>
      </g>
    );
  };

  const dado = (x: number, y: number, nombre: string, color: string, arriba: boolean) => (
    <g>
      <circle cx={x} cy={y} r="3.5" fill={color} />
      <text x={x + 7} y={y + (arriba ? -6 : 14)} fontSize="12" fontWeight="700" fill={color} fontFamily={SANS}>{nombre}</text>
    </g>
  );

  const fa = alzado(r);
  const fp = planta(r);
  /** Guía de cada traza tras varios fallos: la proyección prolongada hasta la L.T., o la línea de referencia. */
  const guiaDe = (k: Clave): [Pt, Pt][] => {
    const prolonga = (f: (x: number) => number, x: number): [Pt, Pt] => {
      const desde = x < r.a[0] ? r.b[0] : r.a[0];
      const hasta = x + (x - desde) * 0.15;
      return [[desde, f(desde)], [hasta, f(hasta)]];
    };
    if (k === "Hv") return [prolonga(fa, obj.Hv[0])];
    if (k === "Vp") return [prolonga(fp, obj.Vp[0])];
    return [referencia(k === "Hp" ? obj.Hv[0] : obj.Vp[0])];
  };
  const extra = (
    <div className="flex flex-col gap-2">
      {aviso && !hecho ? (
        <p className={`text-sm ${activas.every((c) => col[c]) ? "font-semibold text-emerald-300" : "text-amber-200"}`} data-testid="bench-aviso">
          {aviso}
        </p>
      ) : null}
      {hecho ? <Resultado ok>{"Las trazas están donde la recta corta a los planos de proyección: H en el PH (H'' en la L.T.) y V en el PV (V' en la L.T.)."}</Resultado> : null}
    </div>
  );
  const pendientes = activas.filter((k) => !col[k]).map((k) => NOMBRE[k]);
  const accion = hecho ? null : pendientes.length ? `arrastra ${pendientes.join(" y ")} a su sitio` : null;

  return (
    <BenchShell scene={escena} notes={block.notes} step={hecho ? FASES.length - 1 : fase} setStep={() => undefined} extra={extra} nav={<></>} accion={accion} label="Hoja con una recta en la épura y sus trazas por colocar">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${MV.w} ${MV.h}`}
        className={`${SVG_CLASS} touch-none select-none`}
        role="group"
        aria-label="Hoja con una recta en la épura y sus trazas por colocar"
        data-testid="bench-practica"
        data-idx={fase}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        style={{ cursor: arrastra ? "grabbing" : "default", outline: "none" }}
      >
        <BenchDefs />
        <Desk w={MV.w} h={MV.h} sheet={MSHEET} />
        <line x1="30" y1={LT_Y} x2="600" y2={LT_Y} stroke={INK} strokeWidth="2.2" />
        <text x="34" y={LT_Y + 15} fontSize="11" fontWeight="700" fill={INK} fontFamily={SANS}>L.T.</text>
        {linea(fa, AZUL, `${r.n}''`, true)}
        {linea(fp, AMBAR, `${r.n}'`, false)}
        {dado(r.a[0], fa(r.a[0]), `${r.pn[0]}''`, AZUL, true)}
        {dado(r.b[0], fa(r.b[0]), `${r.pn[1]}''`, AZUL, true)}
        {dado(r.a[0], fp(r.a[0]), `${r.pn[0]}'`, AMBAR, false)}
        {dado(r.b[0], fp(r.b[0]), `${r.pn[1]}'`, AMBAR, false)}
        {hecho ? null : activas.map((k) => (col[k] ? null : <GuiaFallo key={`g${k}`} n={fallos.de(k)} lineas={guiaDe(k)} sitio={obj[k]} testid={`traza-guia-${k}`} />))}
        {(["Hv", "Hp", "Vp", "Vv"] as Clave[]).map((k) => {
          if (!colV[k]) return null;
          const [x, y] = obj[k];
          const aLT = k === "Hv" || k === "Vp";
          return (
            <g key={k} data-testid={`traza-asa-${k}`} data-colocada="true">
              <circle cx={x} cy={y} r="4.5" fill={COLOR[k]} />
              <text x={x + 8} y={y + (aLT ? (k === "Hv" ? -8 : 18) : k === "Hp" ? 16 : -8)} fontSize="13" fontWeight="800" fill={COLOR[k]} fontFamily={SANS}>{NOMBRE[k]}</text>
            </g>
          );
        })}
        {hecho ? null : (
          <g>
            {activas.map((k, i) => {
              if (col[k]) return null;
              const [x, y] = posDe(k, i);
              return (
                <g key={k} data-testid={`traza-asa-${k}`} data-colocada="false" style={{ cursor: "grab" }}>
                  <circle cx={x} cy={y} r="8" fill={COLOR[k]} fillOpacity="0.9" stroke="#fff" strokeWidth="1.5" />
                  <text x={x + 12} y={y + 5} fontSize="13" fontWeight="700" fill={COLOR[k]} fontFamily={SANS}>{NOMBRE[k]}</text>
                </g>
              );
            })}
          </g>
        )}
      </svg>
    </BenchShell>
  );
}
