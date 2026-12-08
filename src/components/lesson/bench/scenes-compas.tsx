"use client";

import { useContext, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from "react";
import { puntoEnLugar, trazoDeLugar } from "./construcciones-libres";
import type { Lugar } from "./construcciones-datos";
import { ESCUADRA_L, angDe, clamp, dir, dist, dot, enCirculo, interseccionCirculos, puntoMedio, type Pt } from "./geometry";
import { BenchDefs, Cartabon, Compas, Desk, Escuadra, Regla, Transportador, poseCompas } from "./instruments";
import { ANCHO_ESTADO_COMPAS, EstadoCompas } from "./estado-compas";
import { geoDesliza, type DatosDesliza } from "./escuadra-perpendicular";
import { CompasSobreForma, FormaTrazo, type FormaFinal } from "./formas-finales";
import { InstrumentosParalela, planParalela, type OpcionesParalela } from "./paralela-plan";
import { useBenchCheck } from "./practice";
import { ReproCtx } from "./reproduccion";
import { AMBAR, AZUL, Arco, BenchShell, INK, Resultado, SANS, SVG_CLASS, VERDE, f1, type BenchBlock, type BenchSceneName } from "./scenes";
import { ArcoPlano, Punto, puntero } from "./scenes-trazados";

/* ───────────── Utilidades de animación ───────────── */

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const lerpP = (a: Pt, b: Pt, t: number): Pt => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
/** Fracción (0–1) de `p` dentro del tramo [a, b]. */
export const tramo = (p: number, a: number, b: number) => clamp((p - a) / (b - a), 0, 1);
const norm180 = (a: number) => {
  const d = ((((a + 180) % 360) + 360) % 360) - 180;
  return d === -180 ? 180 : d;
};

/** Sin `matchMedia` (tests) o con «reducir movimiento», las animaciones saltan al estado final. */
function sinMovimiento() {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return typeof window !== "undefined";
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Progreso 0→1 que se reinicia cada vez que cambia `clave` (por ejemplo, el paso) o se pulsa «Repetir». Admite pausa. */
export function useProgreso(clave: string | number, ms: number) {
  const reducido = sinMovimiento();
  const repro = useContext(ReproCtx);
  const rep = repro?.rep ?? 0;
  const pausada = repro?.pausaEn === clave;
  const registrar = repro?.registrar;
  const [estado, setEstado] = useState<{ clave: string | number; rep: number; p: number }>({ clave, rep, p: 0 });
  const avance = useRef({ clave, rep, p: 0 });
  useEffect(() => {
    if (registrar) {
      const id = requestAnimationFrame(() => registrar(clave, ms > 1));
      if (reducido) return () => cancelAnimationFrame(id);
    }
    if (reducido) return;
    if (avance.current.clave !== clave || avance.current.rep !== rep) avance.current = { clave, rep, p: 0 };
    if (pausada) return;
    let raf = 0;
    const t0 = performance.now() - avance.current.p * ms;
    const tick = (ahora: number) => {
      const v = Math.min(1, (ahora - t0) / ms);
      avance.current.p = v;
      setEstado({ clave, rep, p: v });
      if (v < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [clave, ms, reducido, rep, pausada, registrar]);
  if (reducido) return 1;
  return estado.clave === clave && estado.rep === rep ? estado.p : 0;
}

/** Arco que se va dibujando de `a1` hacia `a2` según `t` (0–1). */
export function ArcoAnim({ c, r, a1, a2, t, grosor, color }: { c: Pt; r: number; a1: number; a2: number; t: number; grosor?: number; color?: string }) {
  if (t <= 0) return null;
  return <ArcoPlano c={c} r={r} a1={a1} a2={a1 + (a2 - a1) * t} grosor={grosor} color={color} />;
}

/** La regla entra, el lápiz traza la recta por `a` y `b` y la regla se retira. `p` va de 0 a 1. */
export function ReglaTrazando({ a, b, p, ext = 40, extIni = ext, color = INK, testId, w = 1.5, sinRegla = false }: { a: Pt; b: Pt; p: number; ext?: number; /** Cuánto se prolonga el trazo antes de `a` (0: la recta empieza en `a`, como una semirrecta). */ extIni?: number; color?: string; testId?: string; w?: number; /** Solo el trazo, sin la regla (se repasa una línea que ya se ha trazado con ella). */ sinRegla?: boolean }) {
  const L = 300;
  const ang = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
  const rd = (ang * Math.PI) / 180;
  const dir: Pt = [Math.cos(rd), Math.sin(rd)];
  const n: Pt = [-dir[1], dir[0]];
  const mid = puntoMedio(a, b);
  const pose = { x: mid[0] - (dir[0] * L) / 2, y: mid[1] - (dir[1] * L) / 2, rot: ang };
  const entra = tramo(p, 0, 0.3);
  const traza = tramo(p, 0.3, 0.85);
  const sale = tramo(p, 0.85, 1);
  const ini: Pt = [a[0] - dir[0] * extIni, a[1] - dir[1] * extIni];
  const fin: Pt = [b[0] + dir[0] * ext, b[1] + dir[1] * ext];
  const hasta = lerpP(ini, fin, traza);
  const desp = (1 - entra) * 70;
  return (
    <g data-testid={testId}>
      {traza > 0 ? <line x1={ini[0]} y1={ini[1]} x2={hasta[0]} y2={hasta[1]} stroke={color} strokeWidth={w} strokeLinecap="round" /> : null}
      {p < 1 && !sinRegla ? (
        <g opacity={entra * (1 - sale)} transform={`translate(${n[0] * desp} ${n[1] * desp})`} pointerEvents="none">
          <Regla pose={pose} len={L} />
        </g>
      ) : null}
    </g>
  );
}

const AUX_TRAZO = "#6b7480";
const aGrados = (rad: number) => (rad * 180) / Math.PI;

/**
 * Cómo se halla el punto medio de `a`–`b` en el papel: arco desde `a`, arco desde `b` con la misma abertura
 * y recta (mediatriz) por los dos cortes. `p` va de 0 a 1; el punto medio queda a la vista desde 0,86.
 */
export function animPuntoMedio(a: Pt, b: Pt, p: number) {
  const d = dist(a, b);
  const r = 0.56 * d;
  const [c1, c2] = interseccionCirculos(a, r, b, r) as [Pt, Pt];
  const th = aGrados(Math.acos(d / (2 * r))) + 14;
  const baseA = angDe(a, b);
  const baseB = angDe(b, a);
  const t1 = tramo(p, 0, 0.28);
  const t2 = tramo(p, 0.28, 0.56);
  const t3 = tramo(p, 0.56, 0.86);
  // una vez marcado el punto medio se retiran los arcos y la mediatriz para dejar el dibujo limpio
  const nodos = (
    <g data-testid="bench-punto-medio-anim" opacity={1 - tramo(p, 0.9, 1)}>
      <ArcoAnim c={a} r={r} a1={baseA - th} a2={baseA + th} t={t1} />
      <ArcoAnim c={b} r={r} a1={baseB - th} a2={baseB + th} t={t2} />
      {p >= 0.56 ? <ReglaTrazando a={c1} b={c2} p={t3} ext={14} color={AUX_TRAZO} /> : null}
    </g>
  );
  const pose = p < 0.28 ? poseCompas(a, enCirculo(a, r, lerp(baseA - th, baseA + th, t1))) : p < 0.56 ? poseCompas(b, enCirculo(b, r, lerp(baseB - th, baseB + th, t2))) : null;
  return { nodos, pose, listo: p >= 0.86 };
}

/**
 * Cómo se traza una paralela a distancia `r` con compás y regla: arcos de radio `r` desde dos puntos de la recta
 * (`q0`, `q1`, hacia el lado de la normal `n`) y regla apoyada en los dos arcos. `p` va de 0 a 1.
 */
export function animParalelaCompas(q0: Pt, q1: Pt, n: Pt, r: number, p: number) {
  const ang = aGrados(Math.atan2(-n[1], n[0]));
  const t1 = tramo(p, 0, 0.28);
  const t2 = tramo(p, 0.28, 0.56);
  const t3 = tramo(p, 0.56, 1);
  const top = (q: Pt): Pt => [q[0] + n[0] * r, q[1] + n[1] * r];
  const nodos = (
    <g data-testid="bench-paralela-anim">
      <g opacity={1 - tramo(p, 0.94, 1)}>
        <ArcoAnim c={q0} r={r} a1={ang - 16} a2={ang + 16} t={t1} />
        <ArcoAnim c={q1} r={r} a1={ang - 16} a2={ang + 16} t={t2} />
      </g>
      {p >= 0.56 ? <ReglaTrazando a={top(q0)} b={top(q1)} p={t3} ext={140} color="#1f78b4" /> : null}
    </g>
  );
  const pose = p < 0.28 ? poseCompas(q0, enCirculo(q0, r, lerp(ang - 16, ang + 16, t1))) : p < 0.56 ? poseCompas(q1, enCirculo(q1, r, lerp(ang - 16, ang + 16, t2))) : null;
  return { nodos, pose };
}

/**
 * Cómo se traza con escuadra y cartabón la paralela a la recta `a`–`b` por el punto `P`: el cartabón queda fijo, la escuadra
 * desliza rígidamente por él hasta que su borde de dibujo pasa por `P` y el lápiz traza `linea`. La colocación de los
 * instrumentos la planifica `planParalela`. `p` va de 0 a 1.
 */
export function animParaleloEscuadra(a: Pt, b: Pt, P: Pt, linea: [Pt, Pt], p: number, color = "#1f78b4", modo: "cateto" | "hipotenusa" = "cateto", importantes?: Pt[], todos?: { marcas: Pt[]; trazos: [Pt, Pt][]; k: number }) {
  const opacidad = tramo(p, 0, 0.14) * (1 - tramo(p, 0.9, 1));
  const trazo = tramo(p, 0.7, 0.9);
  const fin: Pt = [lerp(linea[0][0], linea[1][0], trazo), lerp(linea[0][1], linea[1][1], trazo)];
  const mov = tramo(p, 0.18, 0.7);
  const suave = mov * mov * (3 - 2 * mov);
  const guia = (q: Pt, d: Pt) => (
    <line data-testid="bench-guia-filo" x1={q[0] - d[0] * 420} y1={q[1] - d[1] * 420} x2={q[0] + d[0] * 420} y2={q[1] + d[1] * 420} stroke="#e0a100" strokeWidth="1.3" strokeDasharray="8 6" opacity={0.9 * opacidad} pointerEvents="none" />
  );
  const trazoNodo = trazo > 0 ? <line x1={linea[0][0]} y1={linea[0][1]} x2={fin[0]} y2={fin[1]} stroke={color} strokeWidth="1.6" strokeDasharray="7 5" strokeLinecap="round" /> : null;
  if (modo === "hipotenusa") return { nodos: animHipotenusa(a, b, P, suave, opacidad, trazo, guia, trazoNodo), listo: p >= 0.9 };
  // con varias paralelas, la colocación se planifica para todas a la vez: así el cartabón queda fijo y la escuadra sobre la recta dibujada
  const plan = todos ? planParalela(a, b, todos.marcas, { importantes, trazos: todos.trazos }) : planParalela(a, b, [P], { importantes, trazos: [linea] });
  const s = plan.sps[todos ? todos.k : 0] * suave;
  const [f0, f1] = plan.filo(s);
  const d: Pt = [f1[0] - f0[0], f1[1] - f0[1]];
  const l = Math.hypot(d[0], d[1]);
  const nodos = (
    <g data-testid="bench-paralelo-escuadra">
      {opacidad > 0 && trazo < 1 ? guia(f0, [d[0] / l, d[1] / l]) : null}
      {trazoNodo}
      {opacidad > 0 ? <InstrumentosParalela plan={plan} s={s} opacidad={opacidad} /> : null}
    </g>
  );
  return { nodos, listo: p >= 0.9 };
}

/** Modo «hipotenusa»: la hipotenusa de la escuadra va sobre la recta, el cartabón se apoya en un cateto suyo y la escuadra desliza hasta que la hipotenusa pasa por P. */
function animHipotenusa(a: Pt, b: Pt, P: Pt, suave: number, opacidad: number, trazo: number, guia: (q: Pt, d: Pt) => ReactNode, trazoNodo: ReactNode) {
  const L = dist(a, b);
  const u0: Pt = [(b[0] - a[0]) / L, (b[1] - a[1]) / L];
  const t = (P[0] - a[0]) * u0[0] + (P[1] - a[1]) * u0[1];
  const pie: Pt = [a[0] + u0[0] * t, a[1] + u0[1] * t];
  const theta0 = aGrados(Math.atan2(u0[1], u0[0]));
  const d0 = dot([P[0] - pie[0], P[1] - pie[1]], dir(theta0 + 90));
  const theta = d0 < 0 ? theta0 + 180 : theta0;
  const d = Math.abs(d0);
  const u = dir(theta);
  const n: Pt = dir(theta + 90);
  const s = d * Math.SQRT2 * suave;
  const k = ESCUADRA_L / Math.SQRT2;
  const c0: Pt = [pie[0] - u[0] * d, pie[1] - u[1] * d];
  const diag: Pt = [(u[0] + n[0]) / Math.SQRT2, (u[1] + n[1]) / Math.SQRT2];
  const R: Pt = [c0[0] + u[0] * k, c0[1] + u[1] * k];
  const poses = {
    escuadra: { x: c0[0] - n[0] * k + diag[0] * s, y: c0[1] - n[1] * k + diag[1] * s, rot: theta + 45 },
    cartabon: { x: R[0] + diag[0] * 50, y: R[1] + diag[1] * 50, rot: theta + 225 },
  };
  return (
    <g data-testid="bench-paralelo-escuadra">
      {opacidad > 0 && trazo < 1 ? guia([pie[0] + n[0] * (s / Math.SQRT2), pie[1] + n[1] * (s / Math.SQRT2)], u) : null}
      {trazoNodo}
      {opacidad > 0 ? (
        <g opacity={opacidad} pointerEvents="none">
          <Cartabon pose={poses.cartabon} />
          <Escuadra pose={poses.escuadra} />
        </g>
      ) : null}
    </g>
  );
}

export const MV = { w: 620, h: 380 };
export const MSHEET = { x: 10, y: 10, w: 600, h: 360 };

/* ───────────── Mediatriz: explicación animada ───────────── */

export function MediatrizCompas({ block }: { block: BenchBlock }) {
  const A: Pt = [210, 190];
  const B: Pt = [410, 190];
  const r = 130;
  const [C, D] = interseccionCirculos(A, r, B, r) as [Pt, Pt];
  const M = puntoMedio(A, B);
  const aC = angDe(A, C);
  const aD = angDe(A, D);
  const bC = angDe(B, C);
  const bD = angDe(B, D) < 0 ? angDe(B, D) + 360 : angDe(B, D);
  const S = 26;
  const [step, setStep] = useState(0);
  const [qy, setQy] = useState(C[1] + 28);
  const [qAgarrada, setQAgarrada] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);
  const p = useProgreso(step, step === 0 ? 4600 : step === 1 ? 5400 : step === 2 ? 3600 : 1);

  const yMin = C[1] - 14;
  const yMax = D[1] + 14;
  const Q: Pt = [M[0], clamp(qy, yMin, yMax)];
  const activoQ = step === 3;
  const onQDown = (ev: ReactPointerEvent) => {
    if (!activoQ) return;
    (ev.currentTarget as Element).setPointerCapture?.(ev.pointerId);
    setQAgarrada(true);
  };
  const onQMove = (ev: ReactPointerEvent) => {
    if (qAgarrada) setQy(clamp(puntero(svgRef.current, ev)[1], yMin, yMax));
  };
  const onQUp = () => setQAgarrada(false);
  const onQKey = (ev: ReactKeyboardEvent) => {
    if (!activoQ) return;
    const paso = ev.shiftKey ? 20 : 4;
    if (ev.key === "ArrowUp") setQy((v) => clamp(v - paso, yMin, yMax));
    else if (ev.key === "ArrowDown") setQy((v) => clamp(v + paso, yMin, yMax));
    else return;
    ev.preventDefault();
  };

  // Arcos desde A (paso 0 se dibujan; después, completos) y desde B (paso 1 se dibujan).
  const a1 = step === 0 ? { arr: tramo(p, 0, 0.42), aba: tramo(p, 0.58, 1) } : { arr: 1, aba: 1 };
  const b1 = step === 1 ? { arr: tramo(p, 0, 0.42), aba: tramo(p, 0.58, 1) } : step > 1 ? { arr: 1, aba: 1 } : { arr: 0, aba: 0 };

  let comp: ReturnType<typeof poseCompas> | null = null;
  if (step === 0) {
    const ang = p < 0.42 ? lerp(aC + S, aC - S, p / 0.42) : p < 0.58 ? lerp(aC - S, aD + S, (p - 0.42) / 0.16) : lerp(aD + S, aD - S, (p - 0.58) / 0.42);
    comp = poseCompas(A, enCirculo(A, r, ang));
  } else if (step === 1) {
    // El compás aparece ya clavado en B, con la misma abertura, y empieza a dibujar.
    const ang = p < 0.42 ? lerp(bC - S, bC + S, p / 0.42) : p < 0.58 ? lerp(bC + S, bD - S, (p - 0.42) / 0.16) : lerp(bD - S, bD + S, (p - 0.58) / 0.42);
    comp = poseCompas(B, enCirculo(B, r, ang));
  }

  const extra = activoQ ? (
    <div className="flex flex-col gap-1" data-testid="bench-mediatriz-panel">
      <p className="text-lg font-bold tabular-nums" data-testid="bench-dists">
        <span style={{ color: AZUL }}>QA = {f1(dist(Q, A))} mm</span>
        <span className="mx-2 text-[color:var(--stage-muted,#b8c2d0)]">;</span>
        <span style={{ color: AMBAR }}>QB = {f1(dist(Q, B))} mm</span>
      </p>
    </div>
  ) : null;

  return (
    <BenchShell scene="mediatriz-compas" notes={block.notes} step={step} setStep={setStep} extra={extra} label="Hoja con un segmento AB y la construcción de su mediatriz con compás">
      <svg ref={svgRef} viewBox={`0 0 ${MV.w} ${MV.h}`} className={`${SVG_CLASS} touch-none select-none`} role="group" aria-label="Hoja con un segmento AB y la construcción de su mediatriz con compás" data-testid="bench-mediatriz">
        <BenchDefs />
        <Desk w={MV.w} h={MV.h} sheet={MSHEET} />
        <line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
        <g data-testid="bench-arcos-a">
          <ArcoAnim c={A} r={r} a1={aC + S} a2={aC - S} t={a1.arr} />
          <ArcoAnim c={A} r={r} a1={aD + S} a2={aD - S} t={a1.aba} />
        </g>
        {step >= 1 ? (
          <g data-testid="bench-arcos-b">
            <ArcoAnim c={B} r={r} a1={bC - S} a2={bC + S} t={b1.arr} />
            <ArcoAnim c={B} r={r} a1={bD - S} a2={bD + S} t={b1.aba} />
          </g>
        ) : null}
        {step >= 2 ? (
          <g data-testid="bench-recta">
            <ReglaTrazando a={C} b={D} p={step === 2 ? p : 1} ext={22} />
            <path d={`M${M[0] + 10} ${M[1]} L${M[0] + 10} ${M[1] - 10} L${M[0]} ${M[1] - 10}`} fill="none" stroke={INK} strokeWidth="0.9" opacity={step === 2 ? tramo(p, 0.85, 1) : 1} />
            <g opacity={step === 2 ? tramo(p, 0.85, 1) : 1}>
              <text x={M[0] + 12} y={C[1] - 26} fontSize="13" fontWeight="700" fill={VERDE} fontFamily={SANS} stroke="#fffefa" strokeWidth="3.5" paintOrder="stroke" strokeLinejoin="round">
                mediatriz
              </text>
              <Punto p={C} nombre="C" dx={8} dy={-2} />
              <Punto p={D} nombre="D" dx={8} dy={14} />
              <Punto p={M} nombre="M" dx={-18} dy={-10} />
            </g>
          </g>
        ) : null}
        {step === 3 ? (
          <g>
            <line x1={Q[0]} y1={Q[1]} x2={A[0]} y2={A[1]} stroke={AZUL} strokeWidth="1.6" strokeDasharray="6 4" />
            <line x1={Q[0]} y1={Q[1]} x2={B[0]} y2={B[1]} stroke={AMBAR} strokeWidth="1.6" strokeDasharray="6 4" />
            <g
              onPointerDown={onQDown}
              onPointerMove={onQMove}
              onPointerUp={onQUp}
              onPointerCancel={onQUp}
              onKeyDown={onQKey}
              tabIndex={0}
              role="slider"
              aria-label="Punto Q sobre la mediatriz"
              aria-valuemin={Math.round(yMin)}
              aria-valuemax={Math.round(yMax)}
              aria-valuenow={Math.round(Q[1])}
              style={{ cursor: qAgarrada ? "grabbing" : "grab", outline: "none" }}
              data-testid="bench-q"
            >
              <circle cx={Q[0]} cy={Q[1]} r="18" fill="transparent" />
              <circle cx={Q[0]} cy={Q[1]} r="7.5" fill={VERDE} stroke="#fff" strokeWidth="1.6" />
            </g>
            <text x={Q[0] + 12} y={Q[1] + 4} fontSize="13" fontWeight="700" fill={INK} fontFamily={SANS} stroke="#fffefa" strokeWidth="3.5" paintOrder="stroke" strokeLinejoin="round">
              Q
            </text>
          </g>
        ) : null}
        <Punto p={A} nombre="A" dx={-16} dy={18} />
        <Punto p={B} nombre="B" dx={8} dy={18} />
        {comp ? (
          <g data-testid="bench-compas" pointerEvents="none">
            <Compas pose={comp.pose} open={comp.open} />
          </g>
        ) : null}
      </svg>
    </BenchShell>
  );
}

/* ───────────── Bisectriz: explicación animada ───────────── */

/** Signo del giro con el que un arco centrado en `c` mirando a `otro` se adentra en el ángulo (lado alejado del vértice). */
function signoInterior(c: Pt, otro: Pt, V: Pt, r: number): 1 | -1 {
  const base = angDe(c, otro);
  return dist(V, enCirculo(c, r, base + 40)) > dist(V, enCirculo(c, r, base - 40)) ? 1 : -1;
}

export function BisectrizCompas({ block }: { block: BenchBlock }) {
  const alfa = clamp(Math.round(block.params?.a ?? 70), 40, 130);
  const V: Pt = [170, 315];
  const r1 = 120;
  const P = enCirculo(V, r1, 0);
  const Qp = enCirculo(V, r1, alfa);
  const cuerda = dist(P, Qp);
  const r2 = clamp(cuerda / 2 + 45, 60, 200);
  const cortes = interseccionCirculos(P, r2, Qp, r2) as [Pt, Pt];
  const T = dist(cortes[0], V) > dist(cortes[1], V) ? cortes[0] : cortes[1];
  const aTP = angDe(P, T);
  const aTQ = angDe(Qp, T);
  const S = 24;
  const [step, setStep] = useState(0);
  const p = useProgreso(step, step === 0 ? 3200 : step === 1 ? 3600 : step === 2 ? 3600 : 4200);
  const lado2 = enCirculo(V, 250, alfa);
  const bis = enCirculo(V, 290, alfa / 2);
  const mitad = Number.isInteger(alfa / 2) ? `${alfa / 2}°` : `${f1(alfa / 2)}°`;

  // Arco desde V (paso 0), desde P (paso 1) y desde Q (paso 2).
  const tV = step === 0 ? tramo(p, 0, 1) : 1;
  const tP = step === 1 ? p : step > 1 ? 1 : 0;
  const tQ = step === 2 ? p : step > 2 ? 1 : 0;

  let comp: ReturnType<typeof poseCompas> | null = null;
  if (step === 0) comp = poseCompas(V, enCirculo(V, r1, lerp(-6, alfa + 6, tV)));
  else if (step === 1) comp = poseCompas(P, enCirculo(P, r2, lerp(aTP - S, aTP + S, tP)));
  else if (step === 2) comp = poseCompas(Qp, enCirculo(Qp, r2, lerp(aTQ + S, aTQ - S, tQ)));

  const pb = step === 3 ? p : 1;

  return (
    <BenchShell scene="bisectriz-compas" notes={block.notes} step={step} setStep={setStep} label="Hoja con un ángulo y la construcción de su bisectriz con compás">
      <svg viewBox={`0 0 ${MV.w} ${MV.h}`} className={SVG_CLASS} role="group" aria-label="Hoja con un ángulo y la construcción de su bisectriz con compás" data-testid="bench-bisectriz">
        <BenchDefs />
        <Desk w={MV.w} h={MV.h} sheet={MSHEET} />
        <line x1={V[0]} y1={V[1]} x2={V[0] + 400} y2={V[1]} stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
        <line x1={V[0]} y1={V[1]} x2={lado2[0]} y2={lado2[1]} stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
        <ArcoAnim c={V} r={r1} a1={-6} a2={alfa + 6} t={tV} />
        <Punto p={V} nombre="V" dx={-16} dy={18} />
        <g opacity={step === 0 ? tramo(p, 0.85, 1) : 1}>
          <Punto p={P} nombre="P" dx={6} dy={18} />
          <Punto p={Qp} nombre="Q" dx={8} dy={-6} />
        </g>
        {step >= 1 ? <ArcoAnim c={P} r={r2} a1={aTP - S} a2={aTP + S} t={tP} /> : null}
        {step >= 2 ? <ArcoAnim c={Qp} r={r2} a1={aTQ + S} a2={aTQ - S} t={tQ} /> : null}
        {step >= 2 ? (
          <g opacity={step === 2 ? tramo(p, 0.9, 1) : 1}>
            <Punto p={T} nombre="T" dx={8} dy={-6} color={VERDE} />
          </g>
        ) : null}
        {step >= 3 ? (
          <g data-testid="bench-bisectriz-recta">
            {/* una sola semirrecta desde V, pasando por T, hasta el borde del dibujo */}
            <ReglaTrazando a={V} b={bis} p={pb} ext={0} extIni={0} color={VERDE} />
            <g opacity={tramo(pb, 0.85, 1)}>
              <Arco v={V} a1={0} a2={-alfa / 2} r={74} color={AMBAR} text={mitad} textSize={14} dr={16} />
              <Arco v={V} a1={-alfa / 2} a2={-alfa} r={96} color={AZUL} text={mitad} textSize={14} dr={16} />
              <text x={bis[0] + 6} y={bis[1] - 4} fontSize="13" fontWeight="700" fill={VERDE} fontFamily={SANS} stroke="#fffefa" strokeWidth="3.5" paintOrder="stroke" strokeLinejoin="round">
                bisectriz
              </text>
            </g>
          </g>
        ) : null}
        {comp ? (
          <g data-testid="bench-compas" pointerEvents="none">
            <Compas pose={comp.pose} open={comp.open} />
          </g>
        ) : null}
      </svg>
    </BenchShell>
  );
}

/* ───────────── Práctica paso a paso con compás y regla ───────────── */

/** `angulo`: marcar un ángulo con el transportador arrastrando el segundo lado hasta su valor. */
/** `medida`: tomar con el compás la distancia entre dos puntos (punta en uno, mina en el otro). */
/** `punto`: tocar un punto concreto de la construcción (solo vale el correcto). */
/** Prolongación (antes y después de `a`–`b`) del trazo de la regla; llega hasta `hastaTrazo` si la construcción lo pide. */
function extTrazoDe(def: Def, a: Pt, b: Pt): { e0: number; e1: number } {
  const base = def.extTrazo ?? 40;
  const h = def.hastaTrazo?.(a, b);
  if (!h) return { e0: base, e1: base };
  const d = dist(a, b) || 1;
  const t = ((h[0] - a[0]) * (b[0] - a[0]) + (h[1] - a[1]) * (b[1] - a[1])) / d;
  if (t > d) return { e0: base, e1: t - d + base };
  if (t < 0) return { e0: -t + base, e1: base };
  return { e0: base, e1: base };
}

export type Tipo = "centro" | "abertura" | "medida" | "arco" | "regla" | "angulo" | "punto" | "auto" | "trazo" | "escuadra" | "perpendicular";

export type Est = {
  /** Fase actual; `fases.length` = construcción terminada. */
  fase: number;
  centros: Pt[];
  radios: number[];
  /** Ángulo de la mina respecto de la dirección de referencia del arco en curso. */
  rho: number;
  /** Tramo de ángulos ya trazado en cada arco. */
  /** Tramo recorrido de cada arco; `u` es el ángulo acumulado sin saltos (para circunferencias completas en cualquier sentido). */
  cub: ({ lo: number; hi: number; u?: number } | null)[];
  clics: Pt[];
  /** Puntos tocados en una fase `medida`. */
  medida: Pt[];
  /** Ángulo (°, antihorario) que marca el segundo lado en una fase `angulo`. */
  ang: number;
  /** Rectas ya trazadas con la regla en fases `trazo` (cada una por dos puntos). */
  trazos: [Pt, Pt][];
  /** Primer punto tocado de la recta que se está trazando. */
  pend: Pt | null;
  /** Cuánto se ha deslizado la escuadra sobre el cartabón (fases `escuadra`). */
  esc: number;
};

type CfgArco = { centro: Pt; base: number; signo: 1 | -1; rhoMin: number; rhoMax: number; req: [number, number] };

export type Def = {
  scene: BenchSceneName;
  fases: Tipo[];
  /** Dibujo base de la hoja (segmento, ángulo, puntos…). */
  papel: (est: Est) => ReactNode;
  /** Puntos donde se puede clavar la punta en el centro número `idx`. */
  candidatos: (est: Est, idx: number) => Pt[];
  /** Puntos entre los que se puede tomar una medida con el compás (fase `medida`). */
  medibles?: (est: Est) => Pt[];
  /** Fase `angulo`: vértice, dirección del primer lado, valor que hay que marcar y largo del segundo lado. */
  angulo?: (est: Est) => { centro: Pt; base: number; objetivo: number; largo: number; /** Sentido en que se mide el ángulo desde `base`: 1 antihorario (por defecto), -1 horario. */ signo?: 1 | -1 };
  /** Compás fijo que se muestra aparte (por ejemplo, con la medida ya tomada). */
  compasEspecial?: (est: Est, tipo: Tipo | undefined) => { n: Pt; m: Pt } | null;
  radioLim: (a: number) => [number, number];
  radioIni: (a: number, est: Est) => number;
  arco: (est: Est, n: number, radio: number, c: Pt) => CfgArco;
  rhoIni: (n: number) => number;
  /** Puntos de la construcción a los que se ajustan los toques de la regla. */
  cortes: (est: Est) => Pt[];
  /** Toques de la fase final (2 por defecto: dos puntos de la regla; 1: marcar un punto; 6: tres pasadas de la regla). */
  nClics?: number;
  /** Si es true, la fase final no dibuja la recta de la regla (la construcción se muestra en `papel`). */
  sinRegla?: boolean;
  /**
   * Fases `escuadra`: el cartabón se apoya en la `recta` y el alumno desliza la escuadra hasta que su filo pasa por
   * cada `marca` (una fase por objetivo, en orden); `corte` es donde la paralela trazada llega a la recta de trabajo.
   */
  escuadra?: (est: Est) => { recta: [Pt, Pt]; objetivos: { marca: Pt; corte: Pt }[]; /** Puntos que los instrumentos no deben tapar. */ importantes?: Pt[] };
  /** Cuánto se prolongan las rectas de las fases `trazo` (40 por defecto). */
  extTrazo?: number;
  /**
   * Fase `perpendicular`: la escuadra desliza sobre el cartabón (apoyado en `recta`) hasta que su filo pasa por `punto`;
   * al soltarla ahí queda trazada la recta `traza`.
   */
  perpendicular?: (est: Est) => DatosDesliza;
  /** Índices de los arcos que dejan de dibujarse (trazo auxiliar que ya no hace falta). */
  ocultarArcos?: (est: Est) => number[];
  /** Marcas pequeñas que quedan donde un arco ya borrado dio su punto (centro, radio y ángulo en grados). */
  miniArcos?: (est: Est) => { c: Pt; r: number; a: number }[];
  /** Índices (en `est.trazos`) de las rectas auxiliares que dejan de dibujarse. */
  ocultarTrazos?: (est: Est) => number[];
  /** Las rectas de las fases `trazo` son auxiliares: se dibujan finas y grises (como un lápiz 2H). */
  trazoFino?: boolean;
  /** Grosor de los lados que traza la regla al final (fase `auto`): el dibujo definitivo, como un lápiz B. */
  grosorAuto?: number;
  /**
   * Fase `regla` en cadena: cada toque es un vértice y la regla une cada uno con el anterior (la pluma no se levanta);
   * `nClics` es el total de toques (el de salida y uno por trazo).
   */
  cadena?: boolean;
  /** Puntos que se resaltan como guía (por defecto, los de `cortes`): en una cadena, solo los destinos válidos. */
  guia?: (est: Est) => Pt[];
  /**
   * Fase `punto` con un punto libre (no sale de ningún corte, p. ej. «otro punto de r»): el alumno toca cualquier
   * punto de este lugar, que se resalta siempre. `elegir` recibe el punto tomado (ya sobre el lugar).
   */
  lugar?: (est: Est) => Lugar | null;
  elegir?: (est: Est, p: Pt) => void;
  /** Texto de «Tu turno» propio del paso actual (por ejemplo, según cuántos puntos se han tocado ya). */
  accion?: (est: Est) => string | null;
  /** Cada fase `escuadra` empieza con la escuadra en su posición inicial (rectas de apoyo distintas en cada una). */
  reiniciarEscuadra?: boolean;
  /** Índices de los arcos que forman el resultado: se dibujan con trazo fuerte aunque la construcción haya terminado. */
  principales?: number[];
  /** Fase `auto`: segmentos que la regla traza sola, uno tras otro, y con los que acaba el ejercicio. */
  autoLados?: (est: Est) => [Pt, Pt][];
  /** Resultado en trazo grueso (circunferencias, arcos o curvas) que se dibuja al final. */
  autoFormas?: () => FormaFinal[];
  /** Cuánto se prolonga la recta de la regla más allá de los puntos tocados (28 por defecto). */
  extRegla?: number;
  /** Punto hasta el que debe llegar (y pasar) la recta trazada por `a`–`b` en las fases `trazo`. */
  hastaTrazo?: (a: Pt, b: Pt) => Pt | null;
  /** Recta de la regla fina y gris (construcción auxiliar), como las demás líneas 2H. */
  reglaFina?: boolean;
  /** Dibujo que va por encima de las rectas de la regla (p. ej. el resultado en color); `t` (0–1) anima su aparición al terminar. */
  encima?: (est: Est, t: number) => ReactNode;
  /** Texto de progreso bajo el paso (por ejemplo, «Lados trazados: 1 de 3»). */
  progreso?: (est: Est) => string | null;
  /** Radio de ajuste de los toques de `punto` y `regla` (14 por defecto). */
  snap?: number;
  /** Permite tocar varias veces el mismo punto en la fase `regla` (la unión de A′, B′ y C′). */
  repetir?: boolean;
  /** Mensaje de error si el toque (ya ajustado a un punto de la construcción) no es válido en este momento. */
  validarClic?: (est: Est, punto: Pt) => string | null;
  /** Mensaje de error si la abertura elegida no sirve; el alumno la corrige antes de seguir. */
  validarAbertura?: (est: Est, aIdx: number, radio: number) => string | null;
  evaluar: (est: Est) => { ok: boolean; mensaje: string };
};

export const SNAP = 14;

/** Trazos hechos directamente con el filo de la escuadra o del cartabón: se dibujan sin animar la regla. */
const TRAZOS_DIRECTOS = new WeakSet<object>();
const trazoDirecto = (t: [Pt, Pt]): [Pt, Pt] => {
  TRAZOS_DIRECTOS.add(t);
  return t;
};
/** Margen (mm sobre el cartabón) con el que la escuadra encaja en la marca pedida. */
const ENCAJE = 9;

/** Datos de la escuadra deslizando sobre el cartabón para una `recta` y las `marcas` por las que debe pasar el borde de dibujo. */
export function prepararEscuadra(recta: [Pt, Pt], marcas: Pt[], opciones: OpcionesParalela = {}) {
  const plan = planParalela(recta[0], recta[1], marcas, opciones);
  return { plan, desliza: plan.desliza, sps: plan.sps };
}
const HIT = 24;

function mapaFases(fases: Tipo[]) {
  const arcos: { c: number; a: number }[] = [];
  let c = -1;
  let a = -1;
  fases.forEach((t) => {
    if (t === "centro") c += 1;
    if (t === "abertura" || t === "medida") a += 1;
    if (t === "arco") arcos.push({ c, a });
  });
  return arcos;
}

const cuenta = (fases: Tipo[], hasta: number, t: Tipo) => fases.slice(0, hasta).filter((x) => x === t).length;
/** Cuántas aberturas se han fijado antes de la fase `hasta` (por «abertura» o por «medida»). */
const cuentaAb = (fases: Tipo[], hasta: number) => fases.slice(0, hasta).filter((x) => x === "abertura" || x === "medida").length;

export function Practica({ block, def, vista }: { block: BenchBlock; def: Def; vista: { w: number; h: number; sheet: { x: number; y: number; w: number; h: number } } }) {
  const { fases } = def;
  const mapa = mapaFases(fases);
  const inicial: Est = { fase: 0, centros: [], radios: [], rho: 0, cub: [], clics: [], medida: [], ang: 20, trazos: [], pend: null, esc: 0 };
  const [est, setEst] = useState<Est>(inicial);
  const [prev, setPrev] = useState<Est[]>([]);
  const [agarrada, setAgarrada] = useState(false);
  const [aviso, setAviso] = useState<string | null>(null);
  /** Intentos fallidos seguidos en la fase actual y pista pedida: con 2 fallos la escena enseña qué hacer. */
  const [fallos, setFallos] = useState(0);
  const [pista, setPista] = useState(false);
  /** Posición del puntero sobre la hoja cuando hay un punto elegido: de ahí sale la goma hasta el puntero. */
  const [hover, setHover] = useState<Pt | null>(null);
  const fallar = (mensaje: string) => {
    setAviso(mensaje);
    setFallos((n) => n + 1);
  };
  const svgRef = useRef<SVGSVGElement>(null);
  const temporizador = useRef<number | null>(null);
  const dragEsc = useRef<{ inicio: Pt; esc0: number } | null>(null);
  /** Hay un arrastre en curso (no depende del render: un toque muy corto también cuenta). */
  const arrastrando = useRef(false);

  const hecha = est.fase >= fases.length;
  const tipo = hecha ? undefined : fases[est.fase];
  const evaluacion = def.evaluar(est);
  const datosEsc = tipo === "escuadra" && def.escuadra ? def.escuadra(est) : null;
  const datosPerp = tipo === "perpendicular" && def.perpendicular ? def.perpendicular(est) : null;
  const desl = datosPerp ? geoDesliza(datosPerp) : null;
  const prep = datosEsc ? prepararEscuadra(datosEsc.recta, datosEsc.objetivos.map((o) => o.marca), { importantes: datosEsc.importantes, trazos: datosEsc.objetivos.map((o) => [o.marca, o.corte] as [Pt, Pt]) }) : null;
  const { resultado, finalizar } = useBenchCheck();
  const bloqueada = resultado !== null;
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
  const nAuto = fases[fases.length - 1] === "auto" ? (def.autoLados?.(est).length ?? 0) + (def.autoFormas?.().length ?? 0) : 0;
  const msAuto = sinMovimiento() ? 0 : nAuto * 1100;

  // Configuración del arco al que se refiere la fase actual.
  const nArcoPrevio = cuenta(fases, est.fase, "arco");
  const nDisp = tipo === "arco" ? nArcoPrevio : tipo === "abertura" ? nArcoPrevio : nArcoPrevio - 1;
  const cfgDe = (n: number, radio: number, estado: Est = est): CfgArco | null => {
    const m = mapa[n];
    if (!m || !estado.centros[m.c]) return null;
    return def.arco(estado, n, radio, estado.centros[m.c]);
  };
  const radioDe = (n: number, estado: Est = est) => estado.radios[mapa[n]?.a ?? 0];

  const entrar = (e: Est, f: number): Est => {
    const t = fases[f];
    const out: Est = { ...e, fase: f, radios: [...e.radios], cub: [...e.cub] };
    if (t === "medida") out.medida = [];
    if (t === "angulo") out.ang = 20;
    if (t === "escuadra" && def.reiniciarEscuadra) out.esc = 0;
    if (t === "perpendicular") out.esc = 0;
    if (t === "abertura") {
      const a = cuentaAb(fases, f);
      if (out.radios[a] === undefined) out.radios[a] = def.radioIni(a, out);
    }
    if (t === "arco") {
      const n = cuenta(fases, f, "arco");
      out.cub[n] = { lo: out.rho, hi: out.rho };
    }
    return out;
  };
  const avanzar = (e: Est) => {
    const nuevo = entrar(e, e.fase + 1);
    setPrev((h) => [...h, est]);
    setEst(nuevo);
    setAviso(null);
    setFallos(0);
    setPista(false);
    setHover(null);
    if (nuevo.fase >= fases.length) finalizar();
    else if (fases[nuevo.fase] === "auto") {
      // la regla traza sola los lados que faltan y, al acabar, el ejercicio se da por superado
      temporizador.current = window.setTimeout(() => {
        setEst((e) => ({ ...e, fase: fases.length }));
        finalizarRef.current();
      }, msAuto + 250);
    }
  };

  const rhoDe = (cfg: CfgArco, p: Pt) => clamp(norm180(cfg.signo * (angDe(cfg.centro, p) - cfg.base)), cfg.rhoMin, cfg.rhoMax);

  const onDown = (ev: ReactPointerEvent) => {
    if (bloqueada || hecha || !tipo || tipo === "auto") return;
    const p = puntero(svgRef.current, ev);
    if (tipo === "centro") {
      const idx = cuenta(fases, est.fase, "centro");
      const cand = def.candidatos(est, idx).find((c) => dist(c, p) <= HIT);
      if (!cand) {
        fallar("Toca el punto donde quieres clavar la punta seca del compás.");
        return;
      }
      const nSig = cuenta(fases, est.fase, "arco");
      avanzar({ ...est, centros: [...est.centros, cand], rho: def.rhoIni(nSig) });
      return;
    }
    if (tipo === "angulo") {
      (ev.currentTarget as Element).setPointerCapture?.(ev.pointerId);
      setAgarrada(true);
      return;
    }
    if (tipo === "medida") {
      const cand = (def.medibles?.(est) ?? []).filter((c) => dist(c, p) <= HIT).sort((u, v) => dist(u, p) - dist(v, p))[0];
      if (!cand || (est.medida[0] && dist(est.medida[0], cand) < 1)) {
        fallar(est.medida.length === 0 ? "Toca uno de los dos puntos marcados para clavar la punta del compás." : "Toca el otro punto para colocar la mina.");
        return;
      }
      if (est.medida.length === 0) {
        setEst({ ...est, medida: [cand] });
        setAviso(null);
        return;
      }
      const radios = [...est.radios];
      radios[cuentaAb(fases, est.fase)] = dist(est.medida[0], cand);
      avanzar({ ...est, medida: [...est.medida, cand], radios });
      return;
    }
    if (tipo === "trazo") {
      const objetivos = def.cortes(est);
      const cand = objetivos.find((c) => dist(c, p) <= (def.snap ?? SNAP));
      if (!cand) {
        fallar("Toca uno de los dos puntos por los que debe pasar la regla.");
        return;
      }
      if (est.pend && dist(est.pend, cand) < 1) {
        fallar("Ese punto ya lo has usado: toca el otro punto por el que pasa la regla.");
        return;
      }
      if (est.pend && est.trazos.some(([x, y]) => (dist(x, est.pend!) < 1 && dist(y, cand) < 1) || (dist(x, cand) < 1 && dist(y, est.pend!) < 1))) {
        fallar("Esa recta ya está trazada: elige otros dos puntos.");
        return;
      }
      setAviso(null);
      if (!est.pend) setEst({ ...est, pend: cand });
      else avanzar({ ...est, trazos: [...est.trazos, [est.pend, cand]], pend: null });
      return;
    }
    const libre = tipo === "punto" ? def.lugar?.(est) : null;
    if (libre) {
      const q = puntoEnLugar(libre, p);
      if (!q) {
        fallar("Toca un punto del tramo resaltado: ahí puedes elegirlo donde quieras.");
        return;
      }
      setAviso(null);
      def.elegir?.(est, q);
      avanzar(est);
      return;
    }
    if (tipo === "punto" || tipo === "regla") {
      const snap = def.snap ?? SNAP;
      const objetivos = def.cortes(est);
      const cand = objetivos.find((c) => dist(c, p) <= snap);
      if (!cand) {
        fallar(tipo === "punto" ? "Ese no es el punto que se busca: toca donde se cortan los arcos." : "Toca uno de los puntos de la construcción por donde debe pasar la regla.");
        return;
      }
      if (tipo === "punto") {
        // el punto queda marcado; los arcos de este vértice quedan como trazo auxiliar, más suave
        avanzar(est);
        return;
      }
      const mal = def.validarClic?.(est, cand);
      if (mal) {
        fallar(mal);
        return;
      }
      if (!def.repetir && est.clics.some((c) => dist(c, cand) < 1)) {
        fallar("Ese punto ya lo has usado: toca el otro punto por el que pasa la regla.");
        return;
      }
      const clics = [...est.clics, cand];
      setAviso(null);
      if (clics.length >= (def.nClics ?? 2)) {
        setPrev((h) => [...h, est]);
        setEst({ ...est, clics, fase: fases.length });
        finalizar();
      } else setEst({ ...est, clics });
      return;
    }
    (ev.currentTarget as Element).setPointerCapture?.(ev.pointerId);
    if (tipo === "escuadra" || tipo === "perpendicular") dragEsc.current = { inicio: p, esc0: est.esc };
    arrastrando.current = true;
    setAgarrada(true);
  };

  const onMove = (ev: ReactPointerEvent) => {
    if (bloqueada || !tipo) return;
    if (!agarrada) {
      if ((tipo === "regla" && def.cadena && est.clics.length > 0) || (tipo === "trazo" && est.pend) || (tipo === "medida" && est.medida.length === 1)) setHover(puntero(svgRef.current, ev));
      return;
    }
    const p = puntero(svgRef.current, ev);
    if (tipo === "escuadra") {
      if (prep && dragEsc.current) {
        const max = Math.max(...prep.sps) + 25;
        const crudo = clamp(dragEsc.current.esc0 + (p[0] - dragEsc.current.inicio[0]) * prep.desliza[0] + (p[1] - dragEsc.current.inicio[1]) * prep.desliza[1], 0, max);
        // cerca de la marca pedida el filo «encaja» en ella (la escuadra se tiñe de verde)
        const objetivo = prep.sps[cuenta(fases, est.fase, "escuadra")];
        setEst({ ...est, esc: Math.abs(crudo - objetivo) <= ENCAJE ? objetivo : crudo });
      }
      return;
    }
    if (tipo === "perpendicular") {
      if (desl && dragEsc.current) {
        const crudo = clamp(dragEsc.current.esc0 + (p[0] - dragEsc.current.inicio[0]) * desl.u[0] + (p[1] - dragEsc.current.inicio[1]) * desl.u[1], 0, desl.max);
        setEst({ ...est, esc: Math.abs(crudo - desl.objetivo) <= ENCAJE ? desl.objetivo : crudo });
      }
      return;
    }
    if (tipo === "angulo") {
      const a = def.angulo?.(est);
      if (a) {
        const lectura = clamp(Math.round(norm180((a.signo ?? 1) * (angDe(a.centro, p) - a.base))), 0, 180);
        // cerca del valor pedido el segundo lado «encaja» en él
        setEst({ ...est, ang: Math.abs(lectura - a.objetivo) <= 3 ? a.objetivo : lectura });
      }
      return;
    }
    if (tipo === "abertura") {
      const aIdx = cuentaAb(fases, est.fase);
      const n = nArcoPrevio;
      const cfg = cfgDe(n, est.radios[aIdx] ?? 80);
      if (!cfg) return;
      const [rMin, rMax] = def.radioLim(aIdx);
      const radio = clamp(dist(cfg.centro, p), rMin, rMax);
      const radios = [...est.radios];
      radios[aIdx] = radio;
      setEst({ ...est, radios, rho: rhoDe(cfg, p) });
    } else if (tipo === "arco") {
      const n = nArcoPrevio;
      const cfg = cfgDe(n, radioDe(n));
      if (!cfg) return;
      const rho = rhoDe(cfg, p);
      const cub = [...est.cub];
      const completa = cfg.req[1] - cfg.req[0] >= 340;
      let hecho: boolean;
      if (completa) {
        // circunferencia entera: se acumula el giro sin saltos para que valga en sentido horario y antihorario
        const c0 = cub[n];
        const u = c0 ? (c0.u ?? est.rho) + norm180(rho - est.rho) : rho;
        const lo = Math.min(c0?.lo ?? u, u);
        const hi = Math.max(c0?.hi ?? u, u);
        cub[n] = { lo, hi, u };
        hecho = hi - lo >= cfg.req[1] - cfg.req[0];
      } else {
        const c0 = cub[n] ?? { lo: rho, hi: rho };
        cub[n] = { lo: Math.min(c0.lo, rho), hi: Math.max(c0.hi, rho) };
        hecho = cub[n]!.lo <= cfg.req[0] && cub[n]!.hi >= cfg.req[1];
      }
      const nuevo = { ...est, rho, cub };
      if (hecho) {
        setAgarrada(false);
        avanzar(nuevo);
      } else setEst(nuevo);
    }
  };
  /** Al soltar la escuadra con el filo sobre la marca pedida, la paralela queda trazada y se pasa a la siguiente. */
  const comprobarEscuadra = (valor: number) => {
    if (!prep || bloqueada) return;
    const k = cuenta(fases, est.fase, "escuadra");
    const objetivo = prep.sps[k];
    if (Math.abs(valor - objetivo) <= ENCAJE) avanzar({ ...est, esc: objetivo });
    else if (valor > objetivo + 4) fallar(`Te has pasado de la marca: desliza la escuadra hacia atrás hasta que su filo pase por ella.`);
    else if (valor > 6) fallar("Todavía no llega: sigue deslizando la escuadra hasta que su filo pase por la marca.");
  };
  /** Al soltar la escuadra con el filo por el punto pedido, la perpendicular queda trazada. */
  const comprobarPerpendicular = () => {
    if (!desl || !datosPerp || bloqueada) return;
    if (Math.abs(est.esc - desl.objetivo) <= 1) avanzar({ ...est, esc: 0, trazos: [...est.trazos, trazoDirecto(datosPerp.traza)] });
    else if (est.esc > desl.objetivo + 4) fallar("Te has pasado: desliza el instrumento hacia atrás hasta que llegue al punto marcado.");
    else if (est.esc > 6) fallar("Todavía no llega: sigue deslizando el instrumento hasta el punto marcado.");
  };
  const onUp = () => {
    const estabaAgarrada = arrastrando.current;
    arrastrando.current = false;
    setAgarrada(false);
    // la abertura se fija al soltar la mina (si no sirve, avisa y se puede seguir ajustando)
    if (tipo === "abertura") {
      if (estabaAgarrada) fijar();
      return;
    }
    if (tipo === "perpendicular") {
      const estaba = dragEsc.current !== null;
      dragEsc.current = null;
      if (estaba) comprobarPerpendicular();
      return;
    }
    if (tipo === "escuadra") {
      const estaba = dragEsc.current !== null;
      dragEsc.current = null;
      if (estaba) comprobarEscuadra(est.esc);
      return;
    }
    if (tipo !== "angulo" || bloqueada) return;
    const a = def.angulo?.(est);
    if (!a) return;
    if (Math.abs(est.ang - a.objetivo) <= 1) avanzar({ ...est, ang: a.objetivo });
    else fallar("El segundo lado todavía no marca el ángulo del giro: ajústalo con la escala del transportador.");
  };

  const fijar = () => {
    if (tipo !== "abertura" || bloqueada) return;
    const aIdx = cuentaAb(fases, est.fase);
    const mal = def.validarAbertura?.(est, aIdx, est.radios[aIdx] ?? 0);
    if (mal) {
      fallar(mal);
      return;
    }
    avanzar(est);
  };
  const deshacer = () => {
    setPrev((h) => {
      const ult = h[h.length - 1];
      if (ult) setEst(ult);
      return h.slice(0, -1);
    });
    setAviso(null);
    setFallos(0);
    setPista(false);
    setAgarrada(false);
  };
  const onKey = (ev: ReactKeyboardEvent) => {
    if (tipo === "escuadra" && !bloqueada && prep) {
      const paso = ev.shiftKey ? 10 : 2;
      const nuevo = ev.key === "ArrowUp" || ev.key === "ArrowRight" ? est.esc + paso : ev.key === "ArrowDown" || ev.key === "ArrowLeft" ? est.esc - paso : null;
      if (nuevo === null) return;
      const k = cuenta(fases, est.fase, "escuadra");
      const valor = clamp(nuevo, 0, Math.max(...prep.sps) + 25);
      if (Math.abs(valor - prep.sps[k]) <= 1) avanzar({ ...est, esc: prep.sps[k] });
      else setEst({ ...est, esc: valor });
      ev.preventDefault();
      return;
    }
    if (tipo === "perpendicular" && !bloqueada && desl && datosPerp) {
      const paso = ev.shiftKey ? 10 : 2;
      const nuevo = ev.key === "ArrowUp" || ev.key === "ArrowRight" ? est.esc + paso : ev.key === "ArrowDown" || ev.key === "ArrowLeft" ? est.esc - paso : null;
      if (nuevo === null) return;
      const valor = clamp(nuevo, 0, desl.max);
      if (Math.abs(valor - desl.objetivo) <= 1) avanzar({ ...est, esc: 0, trazos: [...est.trazos, trazoDirecto(datosPerp.traza)] });
      else setEst({ ...est, esc: valor });
      ev.preventDefault();
      return;
    }
    if (tipo === "angulo" && !bloqueada) {
      const a = def.angulo?.(est);
      const paso = ev.shiftKey ? 10 : 1;
      const nuevo = ev.key === "ArrowLeft" || ev.key === "ArrowUp" ? est.ang + paso : ev.key === "ArrowRight" || ev.key === "ArrowDown" ? est.ang - paso : null;
      if (a && nuevo !== null) {
        const ang = clamp(nuevo, 0, 180);
        if (Math.abs(ang - a.objetivo) <= 0) avanzar({ ...est, ang });
        else setEst({ ...est, ang });
        ev.preventDefault();
      }
      return;
    }
    if (tipo !== "abertura" || bloqueada) return;
    if (ev.key === "Enter" || ev.key === " ") {
      fijar();
      ev.preventDefault();
      return;
    }
    const aIdx = cuentaAb(fases, est.fase);
    const [rMin, rMax] = def.radioLim(aIdx);
    const paso = ev.shiftKey ? 12 : 4;
    const r0 = est.radios[aIdx] ?? 80;
    const r = ev.key === "ArrowRight" || ev.key === "ArrowUp" ? r0 + paso : ev.key === "ArrowLeft" || ev.key === "ArrowDown" ? r0 - paso : null;
    if (r === null) return;
    const radios = [...est.radios];
    radios[aIdx] = clamp(r, rMin, rMax);
    setEst({ ...est, radios });
    ev.preventDefault();
  };

  // --- Dibujo ---
  // Los arcos son trazo auxiliar (como un lápiz 2H): los de vértices ya resueltos, o toda la construcción
  // terminada, quedan más suaves que las rectas del dibujo final.
  const ultPunto = fases.slice(0, est.fase).lastIndexOf("punto");
  const arcosResueltos = ultPunto >= 0 ? cuenta(fases, ultPunto, "arco") : 0;
  const ocultos = def.ocultarArcos?.(est) ?? [];
  const arcosDibujados = est.cub.map((cub, n) => {
    if (!cub || ocultos.includes(n)) return null;
    const cfg = cfgDe(n, radioDe(n));
    if (!cfg) return null;
    const suave = !def.principales?.includes(n) && (hecha || n < arcosResueltos);
    // una circunferencia completa se cierra del todo al terminar de recorrerla
    const cerrada = cfg.req[1] - cfg.req[0] >= 340 && cub.hi - cub.lo >= cfg.req[1] - cfg.req[0];
    return <ArcoPlano key={n} c={cfg.centro} r={radioDe(n)} a1={cerrada ? 0 : cfg.base + cfg.signo * cub.lo} a2={cerrada ? 360 : cfg.base + cfg.signo * cub.hi} grosor={suave ? 0.9 : 1.3} color={suave ? "#8f98a3" : INK} />;
  });

  let compas: ReactNode = null;
  const especial = def.compasEspecial?.(est, tipo) ?? null;
  if (especial) {
    const c = poseCompas(especial.n, especial.m);
    compas = (
      <g data-testid="bench-compas" pointerEvents="none" opacity={tipo === "medida" ? 1 : 0.55}>
        <Compas pose={c.pose} open={c.open} />
      </g>
    );
  } else if (nDisp >= 0 && est.centros.length > 0 && !hecha && tipo !== "regla" && tipo !== "punto" && tipo !== "medida" && tipo !== "angulo" && tipo !== "auto" && tipo !== "trazo" && tipo !== "escuadra" && tipo !== "perpendicular") {
    const nn = Math.min(nDisp, mapa.length - 1);
    const cfg = cfgDe(nn, radioDe(nn));
    if (cfg) {
      const c = poseCompas(cfg.centro, enCirculo(cfg.centro, radioDe(nn), cfg.base + cfg.signo * est.rho));
      compas = (
        <g data-testid="bench-compas" pointerEvents="none" opacity={tipo === "centro" ? 0.5 : 1}>
          <Compas pose={c.pose} open={c.open} />
        </g>
      );
    }
  }
  // Cada pareja de toques es una pasada de la regla; la última se anima y las anteriores quedan trazadas.
  const parejas = Math.floor(est.clics.length / 2);
  const nSegRegla = def.sinRegla ? 0 : def.cadena ? Math.max(0, est.clics.length - 1) : parejas;
  const pRegla = useProgreso((def.cadena ? est.clics.length > 1 : parejas > 0) ? `regla-${est.clics.length}` : "no", 1200);
  const pTrazo = useProgreso(est.trazos.length > 0 ? `trazo-${est.trazos.length}` : "no", 1200);
  // la regla termina su trazo antes de que salgan la escuadra y el cartabón
  const reglaOcupada = (nSegRegla > 0 && pRegla < 1) || (est.trazos.length > 0 && pTrazo < 1);
  const pAuto = useProgreso(tipo === "auto" ? "auto" : "no", Math.max(msAuto, 1));
  const pEncima = useProgreso(def.encima && hecha ? "encima" : "no", 2200);

  const nota = Math.min(est.fase, fases.length - 1);

  const objetivoEsc = prep && tipo === "escuadra" ? prep.sps[cuenta(fases, est.fase, "escuadra")] : null;
  const alineada = objetivoEsc !== null && Math.abs(est.esc - objetivoEsc) < 0.5;
  const filoEsc = prep ? prep.plan.filo(est.esc) : null;

  // Guía: con la pista pedida o tras dos fallos seguidos, la escena resalta lo que hay que tocar o trazar.
  const lugarLibre = tipo === "punto" && !bloqueada && !hecha ? (def.lugar?.(est) ?? null) : null;
  const guiada = (pista || fallos >= 2) && !lugarLibre && !bloqueada && !hecha && tipo !== undefined && tipo !== "auto";
  const anillos: Pt[] = (() => {
    if (!guiada) return [];
    if (tipo === "centro") return def.candidatos(est, cuenta(fases, est.fase, "centro"));
    if (tipo === "medida") return (def.medibles?.(est) ?? []).filter((c) => !(est.medida[0] && dist(est.medida[0], c) < 1));
    if (tipo === "perpendicular") return datosPerp ? [datosPerp.punto] : [];
    if (tipo === "punto" || tipo === "regla") return def.guia?.(est) ?? def.cortes(est);
    if (tipo === "trazo") return def.cortes(est).filter((c) => !(est.pend && dist(est.pend, c) < 1));
    if (tipo === "angulo") {
      const a = def.angulo?.(est);
      return a ? [enCirculo(a.centro, a.largo, a.base + (a.signo ?? 1) * a.objetivo)] : [];
    }
    return [];
  })();
  const arcoGuia = (() => {
    if (!guiada || tipo !== "arco") return null;
    const cfg = cfgDe(nArcoPrevio, radioDe(nArcoPrevio));
    if (!cfg) return null;
    const a1 = cfg.base + cfg.signo * cfg.req[0];
    const a2 = cfg.base + cfg.signo * cfg.req[1];
    const p1 = enCirculo(cfg.centro, radioDe(nArcoPrevio), Math.min(a1, a2));
    const p2 = enCirculo(cfg.centro, radioDe(nArcoPrevio), Math.max(a1, a2));
    return `M${p1[0]} ${p1[1]} A${radioDe(nArcoPrevio)} ${radioDe(nArcoPrevio)} 0 ${Math.abs(a2 - a1) > 180 ? 1 : 0} 0 ${p2[0]} ${p2[1]}`;
  })();
  const TEXTO_PISTA: Record<string, string> = {
    centro: "toca uno de los puntos resaltados para clavar la punta.",
    abertura: "arrastra la mina hasta la abertura que pide el paso y suéltala para fijarla.",
    medida: "toca los dos puntos resaltados, uno tras otro.",
    arco: "arrastra la mina siguiendo el trazo punteado.",
    punto: "toca el punto resaltado.",
    trazo: "toca los puntos resaltados para pasar la regla.",
    regla: "toca los puntos resaltados para pasar la regla.",
    angulo: "arrastra el segundo lado hasta la marca resaltada.",
    escuadra: "arrastra la escuadra hacia la marca resaltada hasta que su filo pase por ella.",
    perpendicular: desl?.texto ?? "arrastra el instrumento hasta el punto resaltado.",
  };
  const TEXTO_ACCION: Record<string, string> = {
    centro: "toca el punto donde clavar el compás",
    abertura: "arrastra la mina y suéltala para fijarla",
    medida: "toca dos puntos para tomar la medida",
    arco: "arrastra la mina para trazar el arco",
    punto: "toca el punto que has encontrado",
    trazo: "toca dos puntos para pasar la regla",
    regla: "toca los puntos por donde pasa la regla",
    angulo: "arrastra el segundo lado hasta el ángulo",
    escuadra: "arrastra la escuadra hasta la marca",
    perpendicular: "desliza el instrumento hasta el punto",
  };
  const accion = !bloqueada && !hecha && tipo && tipo !== "auto" ? (def.accion?.(est) ?? (lugarLibre ? "elige un punto del tramo resaltado" : TEXTO_ACCION[tipo])) : null;
  const extra = (
    <div className="flex flex-col gap-2">
      {alineada ? (
        <p className="text-sm font-semibold text-emerald-300" data-testid="bench-alineada-texto">
          ¡Ahí! El filo pasa por la marca: suelta la escuadra.
        </p>
      ) : null}
      {guiada && tipo ? (
        <p className="text-sm font-semibold text-[#ffd866]" data-testid="bench-pista-texto">
          Pista: {TEXTO_PISTA[tipo]}
        </p>
      ) : null}
      {def.progreso?.(est) && !bloqueada ? (
        <p className="text-sm font-semibold text-[color:var(--stage-muted,#b8c2d0)]" data-testid="bench-progreso">
          {def.progreso(est)}
        </p>
      ) : null}
      {aviso && !bloqueada ? (
        <p className="text-sm text-amber-200" data-testid="bench-aviso">
          {aviso}
        </p>
      ) : null}
      {bloqueada ? <Resultado ok={resultado === true}>{evaluacion.mensaje}</Resultado> : null}
    </div>
  );

  const botonNav = "inline-flex items-center gap-1 rounded-lg border border-[color:var(--stage-border,#3d4f66)] px-3 py-1.5 text-sm font-semibold text-[color:var(--stage-ink,#fff)] hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-35";
  const nav = (
    <>
      <button type="button" onClick={deshacer} disabled={prev.length === 0 || bloqueada || tipo === "auto"} data-testid="bench-deshacer" className={botonNav}>
        Deshacer
      </button>
      <button type="button" onClick={() => setPista(true)} disabled={bloqueada || hecha || tipo === "auto" || guiada} data-testid="bench-pista" className={botonNav}>
        Pista
      </button>
    </>
  );

  return (
    <BenchShell scene={def.scene} notes={block.notes} step={nota} setStep={() => undefined} extra={extra} nav={nav} accion={accion} label="Hoja de dibujo: construcción paso a paso con compás y regla">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${vista.w} ${vista.h}`}
        className={`${SVG_CLASS} touch-none select-none`}
        role="group"
        aria-label="Hoja de dibujo: construcción paso a paso con compás y regla"
        tabIndex={tipo === "abertura" || tipo === "angulo" || tipo === "escuadra" || tipo === "perpendicular" ? 0 : -1}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerLeave={() => setHover(null)}
        onPointerUp={onUp}
        onPointerCancel={() => {
          if (tipo !== "abertura") return onUp();
          arrastrando.current = false;
          setAgarrada(false);
        }}
        onKeyDown={onKey}
        style={{ cursor: bloqueada || hecha ? "default" : tipo === "abertura" || tipo === "arco" || tipo === "angulo" || tipo === "escuadra" || tipo === "perpendicular" ? (agarrada ? "grabbing" : "grab") : "crosshair", outline: "none" }}
        data-testid="bench-practica"
        data-fase={est.fase}
        data-tipo={tipo ?? "hecha"}
      >
        <BenchDefs />
        <Desk w={vista.w} h={vista.h} sheet={vista.sheet} />
        {def.papel(est)}
        <g data-testid="bench-arcos-practica">{arcosDibujados}</g>
        {def.miniArcos ? (
          <g data-testid="bench-marcas-compas">
            {def.miniArcos(est).map((m, i) => {
              const d = Math.min(12, Math.max(2.5, (10 / m.r) * (180 / Math.PI)));
              return <ArcoPlano key={i} c={m.c} r={m.r} a1={m.a - d} a2={m.a + d} grosor={0.9} color="#8f98a3" />;
            })}
          </g>
        ) : null}
        {tipo === "angulo" && def.angulo ? (() => {
          const a = def.angulo(est);
          const fin = enCirculo(a.centro, a.largo, a.base + (a.signo ?? 1) * est.ang);
          return (
            <g data-testid="bench-angulo" pointerEvents="none">
              <g transform={`translate(${a.centro[0]} ${a.centro[1]}) scale(1.8)`}>
                <Transportador pose={{ x: 0, y: 0, rot: -(a.base + ((a.signo ?? 1) === 1 ? 0 : 180)) }} r={70} />
              </g>
              <line x1={a.centro[0]} y1={a.centro[1]} x2={fin[0]} y2={fin[1]} stroke={INK} strokeWidth="1.3" strokeLinecap="round" />
              <circle cx={fin[0]} cy={fin[1]} r="7" fill={AMBAR} stroke="#fff" strokeWidth="1.6" />
              <text x={fin[0] + 10} y={fin[1] - 8} fontSize="14" fontWeight="800" fill={AMBAR} fontFamily={SANS} stroke="#fffefa" strokeWidth="3.5" paintOrder="stroke" strokeLinejoin="round" data-testid="bench-angulo-lectura">
                {est.ang}°
              </text>
            </g>
          );
        })() : null}
        {Array.from({ length: nSegRegla }, (_, i) => (
          <ReglaTrazando key={i} a={def.cadena ? est.clics[i] : est.clics[2 * i]} b={def.cadena ? est.clics[i + 1] : est.clics[2 * i + 1]} p={i === nSegRegla - 1 ? pRegla : 1} ext={def.extRegla ?? 28} color={def.reglaFina ? "#6b7480" : INK} w={def.reglaFina ? 1.1 : 1.5} testId={i === nSegRegla - 1 ? "bench-regla-trazo" : undefined} />
        ))}
        {def.autoLados && (tipo === "auto" || hecha)
          ? def.autoLados(est).map(([a, b], i, todos) => (
              <ReglaTrazando
                key={`auto${i}`}
                a={a}
                b={b}
                p={hecha ? 1 : tramo(pAuto, i / todos.length, (i + 1) / todos.length)}
                ext={0}
                w={def.grosorAuto ?? 1.5}
                testId={i === 0 ? "bench-regla-trazo" : undefined}
                // Si el alumno ya ha trazado ese segmento con la regla, solo se repasa en grueso: no sale otra regla encima.
                sinRegla={est.trazos.some(([u, v]) => (dist(u, a) < 1 && dist(v, b) < 1) || (dist(u, b) < 1 && dist(v, a) < 1))}
              />
            ))
          : null}
        {def.autoFormas && (tipo === "auto" || hecha)
          ? def.autoFormas().map((f, i, todas) => {
              const t = hecha ? 1 : tramo(pAuto, i / todas.length, (i + 1) / todas.length);
              return (
                <g key={`forma${i}`}>
                  <FormaTrazo forma={f} t={t} w={def.grosorAuto ?? 1.5} />
                  <CompasSobreForma forma={f} t={t} />
                </g>
              );
            })
          : null}
        {def.encima ? def.encima(est, hecha ? tramo(pEncima, 0.55, 1) : 0) : null}
        {est.trazos.map(([a, b], i) =>
          (def.ocultarTrazos?.(est) ?? []).includes(i) ? null : TRAZOS_DIRECTOS.has(est.trazos[i]) ? (
            <line key={`t${i}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={def.trazoFino ? "#9aa3ae" : INK} strokeWidth={def.trazoFino ? 0.9 : 1.5} strokeLinecap="round" data-testid="bench-trazo-aux" />
          ) : (
            <ReglaTrazando key={`t${i}`} a={a} b={b} p={i === est.trazos.length - 1 ? pTrazo : 1} ext={extTrazoDe(def, a, b).e1} extIni={extTrazoDe(def, a, b).e0} color={def.trazoFino ? "#9aa3ae" : INK} w={def.trazoFino ? 0.9 : 1.5} testId="bench-trazo-aux" />
          ),
        )}
        {(() => {
          /** Punto elegido que espera al siguiente: aro grande que late, nombre y una goma hasta el puntero. */
          const origen = (c: Pt, color: string, texto: string, id?: string) => (
            <g data-testid={id} pointerEvents="none">
              {hover ? <line x1={c[0]} y1={c[1]} x2={hover[0]} y2={hover[1]} stroke={color} strokeWidth="1.8" strokeDasharray="6 5" opacity="0.85" /> : null}
              <circle cx={c[0]} cy={c[1]} r="11" fill={color} fillOpacity="0.22" stroke={color} strokeWidth="3">
                <animate attributeName="r" values="10;14;10" dur="1.4s" repeatCount="indefinite" />
              </circle>
              <circle cx={c[0]} cy={c[1]} r="4.6" fill={color} stroke="#fff" strokeWidth="1.6" />
              <text x={c[0] - 18} y={c[1] < vista.h / 2 ? c[1] + 30 : c[1] - 20} fontSize="12" fontWeight="800" fill={color} fontFamily={SANS} stroke="#fffefa" strokeWidth="3.5" paintOrder="stroke" strokeLinejoin="round">
                {texto}
              </text>
            </g>
          );
          const marca = (c: Pt, color: string, k: string | number, id: string) => (
            <g key={k} data-testid={id} pointerEvents="none">
              <circle cx={c[0]} cy={c[1]} r="5" fill={color} stroke="#fff" strokeWidth="1.6" />
            </g>
          );
          const ultimoClic = def.cadena && tipo === "regla" && est.clics.length > 0 ? est.clics[est.clics.length - 1] : null;
          return (
            <g>
              {est.pend ? origen(est.pend, AMBAR, "elegido", "bench-pend") : null}
              {est.medida.length === 1 ? origen(est.medida[0], AZUL, "1.º punto", "bench-medida") : est.medida.map((c, i) => marca(c, AZUL, `m${i}`, "bench-medida"))}
              {est.clics.map((c, i) => (ultimoClic && i === est.clics.length - 1 ? null : marca(c, AMBAR, i, "bench-clic")))}
              {ultimoClic ? origen(ultimoClic, AMBAR, "salida", "bench-origen") : null}
            </g>
          );
        })()}
        {tipo === "perpendicular" && desl && datosPerp ? (
          <g data-testid="bench-perpendicular">
            {desl.nodo(est.esc)}
            {(() => {
              const filo = desl.filo(est.esc);
              const alin = Math.abs(est.esc - desl.objetivo) < 0.5;
              const color = alin ? "#1fa84f" : "#ffb400";
              const q = desl.marca;
              return (
                <g pointerEvents="none" data-testid="bench-filo">
                  <line x1={filo.p[0] - filo.dir[0] * 500} y1={filo.p[1] - filo.dir[1] * 500} x2={filo.p[0] + filo.dir[0] * 500} y2={filo.p[1] + filo.dir[1] * 500} stroke={color} strokeWidth="1.6" strokeDasharray="8 6" opacity="0.9" />
                  <circle cx={q[0]} cy={q[1]} r={alin ? 10 : 12} fill="none" stroke={color} strokeWidth="2.8" data-testid={alin ? "bench-alineada" : "bench-marca-objetivo"}>
                    {alin ? null : <animate attributeName="r" values="9;17;9" dur="1.4s" repeatCount="indefinite" />}
                  </circle>
                </g>
              );
            })()}
          </g>
        ) : null}
        {tipo === "escuadra" && prep && !reglaOcupada ? (
          <g data-testid="bench-instrumentos" pointerEvents="none">
            <InstrumentosParalela plan={prep.plan} s={est.esc} />
          </g>
        ) : null}
        {tipo === "escuadra" && !reglaOcupada && filoEsc && objetivoEsc !== null && datosEsc ? (
          <g pointerEvents="none" data-testid="bench-filo">
            {(() => {
              const d: Pt = [filoEsc[1][0] - filoEsc[0][0], filoEsc[1][1] - filoEsc[0][1]];
              const l = Math.hypot(d[0], d[1]);
              const u: Pt = [d[0] / l, d[1] / l];
              const color = alineada ? "#1fa84f" : "#ffb400";
              const marca = datosEsc.objetivos[cuenta(fases, est.fase, "escuadra")].marca;
              return (
                <>
                  <line x1={filoEsc[0][0] - u[0] * 500} y1={filoEsc[0][1] - u[1] * 500} x2={filoEsc[1][0] + u[0] * 500} y2={filoEsc[1][1] + u[1] * 500} stroke={color} strokeWidth="1.6" strokeDasharray="8 6" opacity="0.9" />
                  <circle cx={marca[0]} cy={marca[1]} r={alineada ? 10 : 12} fill="none" stroke={color} strokeWidth="2.8" data-testid={alineada ? "bench-alineada" : "bench-marca-objetivo"}>
                    {alineada ? null : <animate attributeName="r" values="9;17;9" dur="1.4s" repeatCount="indefinite" />}
                  </circle>
                </>
              );
            })()}
          </g>
        ) : null}
        {arcoGuia ? <path d={arcoGuia} fill="none" stroke="#ffb400" strokeWidth="3.4" strokeDasharray="2 7" strokeLinecap="round" pointerEvents="none" data-testid="bench-guia-arco" /> : null}
        {lugarLibre ? (
          <path
            d={trazoDeLugar(lugarLibre)}
            fill={lugarLibre.k === "zona" ? "#5856d61f" : "none"}
            stroke="#5856d6"
            strokeOpacity={0.55}
            strokeWidth={lugarLibre.k === "zona" ? 1.6 : 9}
            strokeLinecap="round"
            pointerEvents="none"
            data-testid="bench-lugar-libre"
          />
        ) : null}
        {anillos.map((c, i) => (
          <g key={`g${i}`} data-testid="bench-guia" pointerEvents="none">
            <circle cx={c[0]} cy={c[1]} r="12" fill="none" stroke="#ffb400" strokeWidth="2.6">
              <animate attributeName="r" values="9;19;9" dur="1.4s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="1;0.35;1" dur="1.4s" repeatCount="indefinite" />
            </circle>
          </g>
        ))}
        {compas}
        {fases.some((f) => f === "centro" || f === "abertura" || f === "medida" || f === "arco") ? (
          <EstadoCompas
            x={vista.sheet.x + vista.sheet.w - ANCHO_ESTADO_COMPAS - 10}
            y={vista.sheet.y + 10}
            estado={bloqueada || hecha ? null : tipo === "centro" ? "pinchando" : tipo === "abertura" || tipo === "medida" ? "abriendo" : tipo === "arco" ? "dibujando" : null}
            activo={agarrada}
          />
        ) : null}
      </svg>
    </BenchShell>
  );
}

/* ───────────── Encadenar construcciones en un solo recorrido ───────────── */

const cuentaTipo = (fases: Tipo[], t: Tipo) => fases.filter((x) => x === t).length;

/**
 * Une varias construcciones (una por vértice) y, opcionalmente, una fase final en un único ejercicio guiado.
 * En cada construcción la última fase `regla` se convierte en `punto` (marcar el resultado y seguir).
 * Cada callback recibe un estado «local» como si la construcción fuera la única, así que se pueden reutilizar
 * las definiciones de un solo vértice tal cual.
 */
export function secuenciar(scene: BenchSceneName, segs: Def[], final?: Def): Def {
  const todos = final ? [...segs, final] : segs;
  const fasesDe = (d: Def, esFinal: boolean): Tipo[] => (esFinal ? d.fases : d.fases.map((t) => (t === "regla" ? "punto" : t)));
  const lista = todos.map((d, i) => fasesDe(d, final !== undefined && i === todos.length - 1));
  const fases = lista.flat();
  const info = lista.map((f, i) => {
    const antes = lista.slice(0, i).flat();
    return { d: todos[i], ini: antes.length, c: cuentaTipo(antes, "centro"), a: antes.filter((x) => x === "abertura" || x === "medida").length, r: cuentaTipo(antes, "arco"), n: f.length };
  });
  const porFase = (fase: number) => info.find((x) => fase >= x.ini && fase < x.ini + x.n) ?? info[info.length - 1];
  const porAb = (a: number) => [...info].reverse().find((x) => a >= x.a) ?? info[0];
  const porArco = (n: number) => [...info].reverse().find((x) => n >= x.r) ?? info[0];
  const local = (x: (typeof info)[number], e: Est): Est => ({ ...e, fase: e.fase - x.ini, centros: e.centros.slice(x.c), radios: e.radios.slice(x.a), cub: e.cub.slice(x.r) });
  const ult = info[info.length - 1];
  const dFinal = ult.d;
  const out: Def = {
    scene,
    fases,
    nClics: dFinal.nClics,
    sinRegla: dFinal.sinRegla,
    extRegla: dFinal.extRegla,
    snap: dFinal.snap,
    repetir: dFinal.repetir,
    papel: (e) => {
      const x = porFase(e.fase);
      return x.d.papel(local(x, e));
    },
    candidatos: (e, idx) => {
      const x = porFase(e.fase);
      return x.d.candidatos(local(x, e), idx - x.c);
    },
    medibles: (e) => {
      const x = porFase(e.fase);
      return x.d.medibles?.(local(x, e)) ?? [];
    },
    angulo: (e) => {
      const x = porFase(e.fase);
      return x.d.angulo!(local(x, e));
    },
    compasEspecial: (e, t) => {
      const x = porFase(e.fase);
      return x.d.compasEspecial?.(local(x, e), t) ?? null;
    },
    radioLim: (a) => {
      const x = porAb(a);
      return x.d.radioLim(a - x.a);
    },
    radioIni: (a, e) => {
      const x = porAb(a);
      return x.d.radioIni(a - x.a, local(x, e));
    },
    arco: (e, n, radio, c) => {
      const x = porArco(n);
      return x.d.arco(local(x, e), n - x.r, radio, c);
    },
    rhoIni: (n) => {
      const x = porArco(n);
      return x.d.rhoIni(n - x.r);
    },
    cortes: (e) => {
      const x = porFase(e.fase);
      return x.d.cortes(local(x, e));
    },
    progreso: (e) => {
      const x = porFase(e.fase);
      return x.d.progreso?.(local(x, e)) ?? null;
    },
    validarClic: (e, p) => dFinal.validarClic?.(local(ult, e), p) ?? null,
    validarAbertura: (e, a, r) => {
      const x = porAb(a);
      return x.d.validarAbertura?.(local(x, e), a - x.a, r) ?? null;
    },
    autoLados: dFinal.autoLados ? (e) => dFinal.autoLados!(local(ult, e)) : undefined,
    extTrazo: dFinal.extTrazo,
    principales: dFinal.principales,
    evaluar: (e) => dFinal.evaluar(local(ult, e)),
  };
  return out;
}

/* ───────────── Mediatriz: práctica ───────────── */

const MA: Pt = [210, 190];
const MB: Pt = [410, 190];
const MAB = dist(MA, MB);

const defMediatriz: Def = {
  scene: "mediatriz-practica",
  fases: ["centro", "abertura", "arco", "centro", "arco", "regla"],
  papel: () => (
    <g>
      <line x1={MA[0]} y1={MA[1]} x2={MB[0]} y2={MB[1]} stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
      <Punto p={MA} nombre="A" dx={-16} dy={18} />
      <Punto p={MB} nombre="B" dx={8} dy={18} />
    </g>
  ),
  candidatos: (est, idx) => (idx === 0 ? [MA, MB] : [dist(est.centros[0], MA) < 1 ? MB : MA]),
  radioLim: () => [40, 170],
  radioIni: () => 70,
  rhoIni: () => 35,
  arco: (est, n, radio, c) => {
    const otro = dist(c, MA) < 1 ? MB : MA;
    const th = radio > MAB / 2 ? (Math.acos(clamp(MAB / (2 * radio), 0, 1)) * 180) / Math.PI : 0;
    const t = Math.max(th, 20) + 6;
    return { centro: c, base: angDe(c, otro), signo: 1, rhoMin: -100, rhoMax: 100, req: [-t, t] };
  },
  validarAbertura: (_est, _a, r) => (r <= MAB / 2 + 4 ? "Con esa abertura los arcos no llegarían a cortarse: debe ser mayor que la mitad de AB. Ábrela más y vuelve a soltarla." : null),
  cortes: (est) => {
    const r = est.radios[0];
    return r !== undefined && r > MAB / 2 + 0.5 ? (interseccionCirculos(MA, r, MB, r) as [Pt, Pt]) : [];
  },
  evaluar: (est) => {
    const r = est.radios[0] ?? 0;
    if (r <= MAB / 2 + 4) return { ok: false, mensaje: "Con esa abertura los arcos no se cortan: debe ser mayor que la mitad de AB. Pulsa «Reintentar» y abre más el compás." };
    const [C, D] = interseccionCirculos(MA, r, MB, r) as [Pt, Pt];
    const [p1, p2] = est.clics;
    if (!p1 || !p2) return { ok: false, mensaje: "Faltan los dos puntos por los que pasa la regla." };
    const bien = (dist(p1, C) <= SNAP + 2 && dist(p2, D) <= SNAP + 2) || (dist(p1, D) <= SNAP + 2 && dist(p2, C) <= SNAP + 2);
    return bien
      ? { ok: true, mensaje: "Correcto: la recta que pasa por los dos puntos donde se cortan los arcos es la mediatriz de AB." }
      : { ok: false, mensaje: "La regla no pasa por los dos puntos donde se cortan los arcos. Pulsa «Reintentar»." };
  },
};

export function MediatrizPractica({ block }: { block: BenchBlock }) {
  return <Practica block={block} def={defMediatriz} vista={{ ...MV, sheet: MSHEET }} />;
}

/* ───────────── Bisectriz: práctica ───────────── */

function defBisectriz(alfa: number): Def {
  const V: Pt = [170, 315];
  const lado = (r: number): [Pt, Pt] => [enCirculo(V, r, 0), enCirculo(V, r, alfa)];
  const corte = (est: Est): Pt | null => {
    const [P, Q] = lado(est.radios[0] ?? 90);
    const r2 = est.radios[1];
    if (r2 === undefined || r2 <= dist(P, Q) / 2 + 0.5) return null;
    const c = interseccionCirculos(P, r2, Q, r2) as [Pt, Pt];
    return dist(c[0], V) > dist(c[1], V) ? c[0] : c[1];
  };
  return {
    scene: "bisectriz-practica",
    fases: ["centro", "abertura", "arco", "centro", "abertura", "arco", "centro", "arco", "regla"],
    papel: (est) => {
      const [P, Q] = lado(est.radios[0] ?? 90);
      const l2 = enCirculo(V, 250, alfa);
      return (
        <g>
          <line x1={V[0]} y1={V[1]} x2={V[0] + 400} y2={V[1]} stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
          <line x1={V[0]} y1={V[1]} x2={l2[0]} y2={l2[1]} stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
          <Punto p={V} nombre="V" dx={-16} dy={18} />
          {est.fase >= 3 ? (
            <>
              <Punto p={P} nombre="P" dx={6} dy={18} />
              <Punto p={Q} nombre="Q" dx={8} dy={-6} />
            </>
          ) : null}
        </g>
      );
    },
    candidatos: (est, idx) => {
      const [P, Q] = lado(est.radios[0] ?? 90);
      if (idx === 0) return [V];
      if (idx === 1) return [P, Q];
      return [dist(est.centros[1], P) < 1 ? Q : P];
    },
    validarAbertura: (est, a, r) => {
      if (a === 0) return null;
      const [P, Q] = lado(est.radios[0] ?? 90);
      return r <= dist(P, Q) / 2 + 5 ? "Con esa abertura los arcos desde P y desde Q no llegarían a cortarse: debe ser mayor que la mitad de PQ. Ábrela más y vuelve a soltarla." : null;
    },
    radioLim: (a) => (a === 0 ? [50, 170] : [30, 200]),
    radioIni: (a, est) => {
      if (a === 0) return 90;
      const [P, Q] = lado(est.radios[0] ?? 90);
      return dist(P, Q) * 0.32;
    },
    rhoIni: (n) => (n === 0 ? 25 : 40),
    arco: (est, n, radio, c) => {
      if (n === 0) return { centro: c, base: 0, signo: 1, rhoMin: -30, rhoMax: alfa + 40, req: [-4, alfa + 4] };
      const [P, Q] = lado(est.radios[0] ?? 90);
      const otro = dist(c, P) < 1 ? Q : P;
      const cu = dist(P, Q);
      const th = radio > cu / 2 ? (Math.acos(clamp(cu / (2 * radio), 0, 1)) * 180) / Math.PI : 45;
      const req: [number, number] = radio > cu / 2 ? [th - 6, th + 6] : [20, 70];
      return { centro: c, base: angDe(c, otro), signo: signoInterior(c, otro, V, radio), rhoMin: -15, rhoMax: 110, req };
    },
    cortes: (est) => {
      const T = corte(est);
      return T ? [V, T] : [V];
    },
    evaluar: (est) => {
      const T = corte(est);
      if (!T) return { ok: false, mensaje: "Con esa abertura los arcos desde P y desde Q no se cortan: debe ser mayor que la mitad de PQ. Pulsa «Reintentar»." };
      const [p1, p2] = est.clics;
      if (!p1 || !p2) return { ok: false, mensaje: "Faltan los dos puntos por los que pasa la regla." };
      const bien = (dist(p1, V) <= SNAP + 2 && dist(p2, T) <= SNAP + 2) || (dist(p1, T) <= SNAP + 2 && dist(p2, V) <= SNAP + 2);
      return bien
        ? { ok: true, mensaje: "Correcto: la recta que une el vértice con el corte de los arcos es la bisectriz del ángulo." }
        : { ok: false, mensaje: "La regla debe pasar por el vértice V y por el punto T donde se cortan los arcos. Pulsa «Reintentar»." };
    },
  };
}

export function BisectrizPractica({ block }: { block: BenchBlock }) {
  const alfa = clamp(Math.round(block.params?.a ?? 70), 40, 130);
  const [def] = useState(() => defBisectriz(alfa));
  return <Practica block={block} def={def} vista={{ ...MV, sheet: MSHEET }} />;
}


/* ───────────── Trasladar un ángulo con compás ───────────── */

const TV1: Pt = [110, 270];
const TV2: Pt = [380, 270];
const TR0 = 90;

/** Papel común: el ángulo original en `V`, la nueva semirrecta en `V'` y los puntos que se van marcando. */
function papelTrasladar(alfa: number, nombres: { pq: boolean; p2: boolean; q2: boolean }, r0: number) {
  const P = enCirculo(TV1, r0, 0);
  const Q = enCirculo(TV1, r0, alfa);
  const P2 = enCirculo(TV2, r0, 0);
  const Q2 = enCirculo(TV2, r0, alfa);
  const lado = enCirculo(TV1, 170, alfa);
  return (
    <g>
      <line x1={TV1[0]} y1={TV1[1]} x2={TV1[0] + 200} y2={TV1[1]} stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
      <line x1={TV1[0]} y1={TV1[1]} x2={lado[0]} y2={lado[1]} stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
      <line x1={TV2[0]} y1={TV2[1]} x2={TV2[0] + 220} y2={TV2[1]} stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
      <Punto p={TV1} nombre="V" dx={-16} dy={18} />
      <Punto p={TV2} nombre="V′" dx={-18} dy={18} />
      {nombres.pq ? (
        <>
          <Punto p={P} nombre="P" dx={6} dy={18} />
          <Punto p={Q} nombre="Q" dx={8} dy={-6} />
        </>
      ) : null}
      {nombres.p2 ? <Punto p={P2} nombre="P′" dx={6} dy={18} /> : null}
      {nombres.q2 ? <Punto p={Q2} nombre="Q′" dx={8} dy={-6} color={VERDE} /> : null}
    </g>
  );
}

export function TrasladarAnguloCompas({ block }: { block: BenchBlock }) {
  const alfa = clamp(Math.round(block.params?.a ?? 55), 25, 110);
  const r0 = TR0;
  const P = enCirculo(TV1, r0, 0);
  const Q = enCirculo(TV1, r0, alfa);
  const P2 = enCirculo(TV2, r0, 0);
  const Q2 = enCirculo(TV2, r0, alfa);
  const aQ2 = angDe(P2, Q2);
  const cuerda = dist(P, Q);
  const S = 24;
  const [step, setStep] = useState(0);
  const p = useProgreso(step, step === 0 ? 3000 : step === 1 ? 3000 : step === 2 ? 1 : step === 3 ? 3000 : 3600);
  const mitad = `${alfa}°`;

  const tV = step === 0 ? p : 1;
  const tV2 = step === 1 ? p : step > 1 ? 1 : 0;
  const tQ2 = step === 3 ? p : step > 3 ? 1 : 0;
  const pb = step === 4 ? p : 1;
  const lejos = enCirculo(TV2, 200, alfa);

  let comp: ReturnType<typeof poseCompas> | null = null;
  if (step === 0) comp = poseCompas(TV1, enCirculo(TV1, r0, lerp(-6, alfa + 6, tV)));
  else if (step === 1) comp = poseCompas(TV2, enCirculo(TV2, r0, lerp(-6, alfa + 6, tV2)));
  else if (step === 2) comp = poseCompas(P, Q);
  else if (step === 3) comp = poseCompas(P2, enCirculo(P2, cuerda, lerp(aQ2 - S, aQ2 + S, tQ2)));

  return (
    <BenchShell scene="trasladar-angulo-compas" notes={block.notes} step={step} setStep={setStep} label="Hoja con un ángulo y su traslado a otra semirrecta con compás">
      <svg viewBox={`0 0 ${MV.w} ${MV.h}`} className={SVG_CLASS} role="group" aria-label="Hoja con un ángulo y su traslado a otra semirrecta con compás" data-testid="bench-trasladar">
        <BenchDefs />
        <Desk w={MV.w} h={MV.h} sheet={MSHEET} />
        {papelTrasladar(alfa, { pq: step > 0 || p > 0.9, p2: step > 1 || (step === 1 && p > 0.9), q2: step > 3 || (step === 3 && p > 0.9) }, r0)}
        <g data-testid="bench-arco-v">
          <ArcoAnim c={TV1} r={r0} a1={-6} a2={alfa + 6} t={tV} />
        </g>
        {step >= 1 ? (
          <g data-testid="bench-arco-v2">
            <ArcoAnim c={TV2} r={r0} a1={-6} a2={alfa + 6} t={tV2} />
          </g>
        ) : null}
        {step === 2 ? <line x1={P[0]} y1={P[1]} x2={Q[0]} y2={Q[1]} stroke={AMBAR} strokeWidth="2" strokeDasharray="6 4" data-testid="bench-cuerda" /> : null}
        {step >= 3 ? (
          <g data-testid="bench-arco-q2">
            <ArcoAnim c={P2} r={cuerda} a1={aQ2 - S} a2={aQ2 + S} t={tQ2} />
          </g>
        ) : null}
        {step >= 4 ? (
          <g data-testid="bench-trasladado">
            <ReglaTrazando a={TV2} b={lejos} p={pb} ext={0} extIni={0} color={VERDE} />
            <g opacity={tramo(pb, 0.85, 1)}>
              <Arco v={TV1} a1={0} a2={-alfa} r={52} color={AMBAR} text={mitad} textSize={14} dr={16} />
              <Arco v={TV2} a1={0} a2={-alfa} r={52} color={AMBAR} text={mitad} textSize={14} dr={16} />
            </g>
          </g>
        ) : null}
        {comp ? (
          <g data-testid="bench-compas" pointerEvents="none">
            <Compas pose={comp.pose} open={comp.open} />
          </g>
        ) : null}
      </svg>
    </BenchShell>
  );
}

function defTrasladar(alfa: number): Def {
  const radio0 = (est: Est) => est.radios[0] ?? 80;
  const PQ = (est: Est): [Pt, Pt] => [enCirculo(TV1, radio0(est), 0), enCirculo(TV1, radio0(est), alfa)];
  const P2 = (est: Est): Pt => enCirculo(TV2, radio0(est), 0);
  const Q2 = (est: Est): Pt => enCirculo(TV2, radio0(est), alfa);
  return {
    scene: "trasladar-practica",
    fases: ["centro", "abertura", "arco", "centro", "arco", "medida", "centro", "arco", "regla"],
    papel: (est) => papelTrasladar(alfa, { pq: est.fase >= 3, p2: est.fase >= 5, q2: est.fase >= 8 }, radio0(est)),
    candidatos: (est, idx) => (idx === 0 ? [TV1] : idx === 1 ? [TV2] : [P2(est)]),
    medibles: (est) => PQ(est),
    compasEspecial: (est, tipo) => (est.medida.length === 2 && tipo === "centro" ? { n: est.medida[0], m: est.medida[1] } : null),
    radioLim: () => [40, 130],
    radioIni: () => 80,
    rhoIni: (n) => (n === 2 ? -25 : 25),
    arco: (est, n, radio, c) => {
      if (n < 2) return { centro: c, base: 0, signo: 1, rhoMin: -30, rhoMax: alfa + 40, req: [-4, alfa + 4] };
      return { centro: c, base: angDe(c, Q2(est)), signo: 1, rhoMin: -45, rhoMax: 45, req: [-8, 8] };
    },
    cortes: (est) => [TV2, Q2(est)],
    evaluar: (est) => {
      const [p1, p2] = est.clics;
      if (!p1 || !p2) return { ok: false, mensaje: "Faltan los dos puntos por los que pasa la regla." };
      const q2 = Q2(est);
      const bien = (dist(p1, TV2) <= SNAP + 2 && dist(p2, q2) <= SNAP + 2) || (dist(p1, q2) <= SNAP + 2 && dist(p2, TV2) <= SNAP + 2);
      return bien
        ? { ok: true, mensaje: "Correcto: el ángulo trasladado mide lo mismo que el original, porque los triángulos VPQ y V′P′Q′ tienen los tres lados iguales." }
        : { ok: false, mensaje: "La regla debe pasar por el vértice V′ y por el punto Q′ donde se cortan los arcos. Pulsa «Reintentar»." };
    },
  };
}

export function TrasladarPractica({ block }: { block: BenchBlock }) {
  const alfa = clamp(Math.round(block.params?.a ?? 55), 25, 110);
  const [def] = useState(() => defTrasladar(alfa));
  return <Practica block={block} def={def} vista={{ ...MV, sheet: MSHEET }} />;
}
