"use client";

import { useMemo, useState, type ReactNode } from "react";
import { AnimDesliza, type DatosDesliza } from "./escuadra-perpendicular";
import { angDe, dist, enCirculo, type Pt } from "./geometry";
import { Compas, poseCompas } from "./instruments";
import { AMBAR, INK, type BenchBlock } from "./scenes";
import { ArcoCompas, CompasEn, Lamina, TransportadorMarca, VERDE_RELLENO, AnguloDato, Dato, usePasoAnim } from "./scenes-construcciones";
import { MSHEET, MV, Practica, ReglaTrazando, animParaleloEscuadra, lerp, tramo, type Def, type Est } from "./scenes-compas";
import { CONSTRUCCIONES, etiqueta, fasesPractica, instrumentoAngulo, marcaAutomatica, medirRepetido, type Construccion, type ConstruccionId, type Op } from "./construcciones-datos";
import { CompasSobreForma, FormaTrazo, type FormaFinal } from "./formas-finales";
import { Seg } from "./scenes-proporcion";
import { AUX, Circ, Dot, Poli } from "./scenes-teoria";
import { ArcoPlano, Punto } from "./scenes-trazados";

/**
 * Animación paso a paso y práctica interactiva de las construcciones de `construcciones-datos.ts`. La práctica reproduce
 * la animación con los instrumentos: el alumno toma las medidas, clava el compás, traza los arcos, pasa la regla, etc.
 */
const vista = { ...MV, sheet: MSHEET };
/** Rectas auxiliares: lápiz duro, finas y claras. */
const AUX_FINO = "#9aa3ae";
const C = (id: ConstruccionId) => CONSTRUCCIONES[id] as Construccion;
const pt = (c: Construccion, n: string): Pt => c.pts[n];

/** Datos de la hoja que no cambian: nombres de los puntos que se rotulan y centro de la figura (para colocar los rótulos). */
function centroFigura(c: Construccion): Pt {
  const ps = Object.entries(c.pts).filter(([k]) => !k.startsWith("_") && !c.datos.some((d) => d.a === k || d.b === k || d.mitad === k)).map(([, p]) => p);
  return [ps.reduce((a, p) => a + p[0], 0) / ps.length, ps.reduce((a, p) => a + p[1], 0) / ps.length];
}

function Rotulo({ c, n, color = INK }: { c: Construccion; n: string; color?: string }) {
  const p = pt(c, n);
  const g = centroFigura(c);
  const fijo = c.rotulos?.[n];
  const dx = fijo ? fijo[0] : p[0] >= g[0] ? 8 : -8 - 7 * etiqueta(n).length;
  const dy = fijo ? fijo[1] : p[1] > 345 ? -8 : p[1] >= g[1] ? 18 : -9;
  return (
    <g>
      {c.soloRotulo?.includes(n) ? null : <Dot p={p} color={color} r={3.2} />}
      {/* un rótulo de recta o de plano (α, t′…) es solo texto: sin el punto que dibuja Punto */}
      <Punto p={p} nombre={etiqueta(n)} dx={dx} dy={dy} color={c.soloRotulo?.includes(n) ? "none" : color} />
    </g>
  );
}

/** Radio del compás en la operación `i`: la última medida tomada antes. */
function radioEn(c: Construccion, i: number): number {
  for (let j = i; j >= 0; j -= 1) {
    const o = c.ops[j];
    if (o.k === "medir") return dist(pt(c, o.de), pt(c, o.a));
  }
  return 0;
}

/** Ángulos (absolutos) que recorre el arco de la operación. */
function angulosArco(c: Construccion, o: Extract<Op, { k: "arco" | "circulo" }>): [number, number] {
  const th = angDe(pt(c, o.c), pt(c, o.hacia));
  if (o.k === "circulo") return [th, th + 360];
  if (o.abs) return o.abs;
  const [lo, hi] = o.ang ?? [-12, 12];
  return [th + lo, th + hi];
}

const ms = (o: Op): number => {
  switch (o.k) {
    case "medir": return 1900;
    case "arco": return 2800;
    case "circulo": return 4200;
    case "recta": return 2000;
    case "perp": return 4200;
    case "angulo": return 3600;
    case "paralelas": return 2600 * o.marcas.length;
    case "lados": return 900 * o.pts.length + 500;
    case "solucion": return o.hasta ? 3200 : 4200;
    case "curva": return 2800;
    case "curvaPuntos": return 3200;
    case "elipse": return 3000;
    case "elipseConjugada": return 3000;
    default: return 1;
  }
};

/** Pasos de la animación: el de los datos y uno por operación (las marcas no son pasos). */
function plan(c: Construccion) {
  const ops: number[] = [];
  c.ops.forEach((o, i) => {
    if (o.k !== "marca") ops.push(i);
  });
  return { ops, ms: [1, ...ops.map((i) => ms(c.ops[i]))] };
}

/** Puntos de la hoja que los instrumentos no deben tapar (los que tienen nombre a la vista, no los auxiliares). */
const puntosImportantes = (c: Construccion): Pt[] => Object.entries(c.pts).filter(([n]) => !n.startsWith("_")).map(([, q]) => q as Pt);

/** Pasada del cartabón o la escuadra que traza un ángulo de 30°, 45° o 60°. */
function datosAngulo(c: Construccion, o: Extract<Op, { k: "angulo" }>): DatosDesliza {
  const v = pt(c, o.v);
  const signo = o.signo ?? 1;
  const largo = o.largo ?? 160;
  return { recta: [v, enCirculo(v, 100, o.base)], punto: v, traza: [v, enCirculo(v, largo, o.base + signo * o.obj)], angulo: { base: o.base, obj: o.obj, signo }, importantes: puntosImportantes(c) };
}

/** Forma final (en trazo grueso) de una operación `solucion` o `curva`. */
function formaDe(c: Construccion, o: Extract<Op, { k: "solucion" | "curva" | "curvaPuntos" | "elipse" | "elipseConjugada" }>): FormaFinal {
  if (o.k === "elipse") return { tipo: "elipse", c: pt(c, o.c), a: o.a, b: o.b };
  if (o.k === "elipseConjugada") return { tipo: "conjugada", c: pt(c, o.c), u: pt(c, o.u), v: pt(c, o.v) };
  if (o.k === "curvaPuntos") return { tipo: "suave", pts: o.pts.map((n) => pt(c, n)), cerrada: o.cerrada };
  if (o.k === "curva") return { tipo: "curva", a: pt(c, o.a), c: pt(c, o.c), b: pt(c, o.b) };
  const centro = pt(c, o.c);
  return { tipo: "circulo", c: centro, r: dist(centro, pt(c, o.hacia)), desde: o.hasta ? pt(c, o.hacia) : undefined, hasta: o.hasta ? pt(c, o.hasta) : undefined, por: o.por ? pt(c, o.por) : undefined };
}

/**
 * Índice de la última marca que sigue a un grupo de arcos (con sus medidas de compás intercaladas): cuando se ha obtenido el punto
 * que se buscaba, esos arcos se borran de la hoja. Devuelve -1 si el arco no termina en una marca.
 */
function finDeArco(c: Construccion, j: number): number {
  let m = j + 1;
  while (m < c.ops.length && (c.ops[m].k === "arco" || c.ops[m].k === "medir")) m += 1;
  const real = (i: number) => { const x = c.ops[i]; return x?.k === "marca" && !x.sim; };
  if (!real(m)) return -1;
  while (real(m + 1)) m += 1;
  return m;
}

/** Pequeños arcos que quedan sobre los puntos hallados con un arco (las marcas del compás), cuando el arco entero se borra. */
function miniArcosDe(c: Construccion, j: number): { c: Pt; r: number; a: number }[] {
  const x = c.ops[j];
  const f = finDeArco(c, j);
  if (x.k !== "arco" || f < 0) return [];
  const centro = pt(c, x.c);
  const r = radioEn(c, j);
  const out: { c: Pt; r: number; a: number }[] = [];
  for (let i = j + 1; i <= f; i += 1) {
    const y = c.ops[i];
    if (y.k !== "marca" || y.sim) continue;
    const q = pt(c, y.p);
    if (Math.abs(dist(centro, q) - r) < 1.5) out.push({ c: centro, r, a: angDe(centro, q) });
  }
  return out;
}

/** Trozo de arco (marca de compás) de unos 20 px centrado en el ángulo `a`. */
const MiniArco = ({ m }: { m: { c: Pt; r: number; a: number } }) => {
  const d = Math.min(12, Math.max(2.5, (10 / m.r) * (180 / Math.PI)));
  return <ArcoPlano c={m.c} r={m.r} a1={m.a - d} a2={m.a + d} color="#8f98a3" grosor={0.9} />;
};

/** Extremos de una recta de la regla, prolongada `ext` por cada lado. */
function prolongar(a: Pt, b: Pt, ext: number, hasta?: Pt): [Pt, Pt] {
  const d = dist(a, b) || 1;
  const u: Pt = [(b[0] - a[0]) / d, (b[1] - a[1]) / d];
  let e0 = ext;
  let e1 = ext;
  if (hasta) {
    // la recta sigue hasta pasar del punto `hasta`
    const t = (hasta[0] - a[0]) * u[0] + (hasta[1] - a[1]) * u[1];
    if (t > d) e1 = t - d + ext;
    else if (t < 0) e0 = -t + ext;
  }
  return [[a[0] - u[0] * e0, a[1] - u[1] * e0], [b[0] + u[0] * e1, b[1] + u[1] * e1]];
}

function BaseHoja({ c, visibles }: { c: Construccion; visibles: Set<string> }) {
  return (
    <g>
      {c.circulos?.map((x, i) => <Circ key={`c${i}`} c={pt(c, x.c)} r={x.r} color={INK} w={1.6} />)}
      {/* la figura dada va a lápiz medio; los auxiliares (y las rectas de construcción) más flojos, como lápiz duro (2H) */}
      {c.base?.map(([a, b], i) => {
        const suave = c.suave?.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
        return <Seg key={`b${i}`} a={pt(c, a)} b={pt(c, b)} color={suave ? AUX_FINO : INK} w={suave ? 0.9 : 2} />;
      })}
      {c.curvaBase ? <polyline points={c.curvaBase.map((q) => q.join(",")).join(" ")} fill="none" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" /> : null}
      {c.datos.map((d) => (
        <g key={d.nombre}>
          <Dato a={pt(c, d.a)} b={pt(c, d.b)} nombre={d.nombre} color={d.color === "ambar" ? AMBAR : undefined} />
          {d.mitad ? <Seg a={[pt(c, d.mitad)[0], pt(c, d.mitad)[1] - 6]} b={[pt(c, d.mitad)[0], pt(c, d.mitad)[1] + 6]} color={INK} w={1.2} /> : null}
        </g>
      ))}
      {c.angDatos?.map((a) => <AnguloDato key={a.nombre} v={a.v} ang={a.ang} nombre={a.nombre} />)}
      {[...visibles].filter((n) => !n.startsWith("_") && !c.datos.some((d) => d.a === n || d.b === n || d.mitad === n)).map((n) => <Rotulo key={n} c={c} n={n} />)}
    </g>
  );
}

/* ───────────── Animación ───────────── */

export function ConstruccionAnim({ block, id }: { block: BenchBlock; id: ConstruccionId }) {
  const c = C(id);
  const pl = plan(c);
  const { step, setStep, p } = usePasoAnim(pl.ms);
  const o = step === 0 ? -1 : pl.ops[step - 1];
  const actual = o >= 0 ? c.ops[o] : null;
  const ext = c.ext ?? 30;

  // puntos a la vista: los dados y las marcas de las operaciones ya terminadas (las de la actual, al acabarla)
  const visibles = new Set<string>(c.dados);
  c.ops.forEach((x, j) => {
    if (x.k !== "marca") return;
    let previa = j - 1;
    while (previa >= 0 && c.ops[previa].k === "marca") previa -= 1;
    if (o > previa || (o === previa && p > 0.88)) visibles.add(x.p);
  });
  c.ops.forEach((x, j) => {
    if (x.k === "paralelas" && (j < o || (j === o && p > 0.95))) x.cortes.forEach((q) => visibles.add(q));
  });

  /** Opacidad de un arco auxiliar: desaparece cuando una recta posterior «limpia» la hoja. */
  const opacidadArco = (j: number) => {
    let op = 1;
    c.ops.forEach((y, k) => {
      if (k > j && y.k === "recta" && y.limpia) {
        if (k < o) op = 0;
        else if (k === o) op = Math.min(op, 1 - tramo(p, 0.9, 1));
      }
    });
    return op;
  };

  /** Los arcos que ya han dado su punto se borran; las rectas auxiliares se aclaran para que no estorben. */
  const LUZ = 0.28;
  const luz = (j: number) => {
    const x = c.ops[j];
    let fin = -1; // índice de la operación tras la que el trazo ya no hace falta
    if (x.k === "arco") {
      return 1; // el arco entero se borra aparte (queda solo su marca en el punto)
    } else if (x.k === "recta") {
      if (c.ops[j + 1]?.k === "marca") fin = j + 1;
      else {
        c.ops.forEach((y, k) => {
          if (k > j && y.k === "paralelas" && [...y.marcas, ...y.cortes].some((n) => n === x.a || n === x.b)) fin = k;
        });
      }
    }
    if (fin < 0) return 1;
    if (o > fin) return LUZ;
    if (o === fin) return 1 - (1 - LUZ) * tramo(p, 0.85, 1);
    return 1;
  };

  const nodos: ReactNode[] = [];
  let instrumento: ReactNode = null;
  const ultimoLados = c.ops.map((x) => x.k).lastIndexOf("lados");
  c.ops.forEach((x, j) => {
    if (j > o) return;
    const t = j === o ? p : 1;
    const key = `op${j}`;
    switch (x.k) {
      case "arco":
      case "circulo": {
        const fade = x.k === "arco" ? opacidadArco(j) : 1;
        if (fade <= 0) break;
        const r = radioEn(c, j);
        const [a1, a2] = angulosArco(c, x);
        // cuando el arco ha dado su punto se borra como con una goma y solo quedan unas marcas pequeñas donde cortaba
        const fin = x.k === "arco" ? finDeArco(c, j) : -1;
        const borrado = fin < 0 ? 0 : o > fin ? 1 : o === fin ? tramo(p, 0.85, 1) : 0;
        if (borrado > 0) {
          nodos.push(<g key={`${key}-m`} opacity={fade * borrado}>{miniArcosDe(c, j).map((m, i) => <MiniArco key={i} m={m} />)}</g>);
          if (borrado >= 1) break;
        }
        nodos.push(
          <g key={key} opacity={fade * luz(j) * (1 - borrado)}>
            {x.k === "circulo" && t >= 0.999 ? <circle cx={pt(c, x.c)[0]} cy={pt(c, x.c)[1]} r={r} fill="none" stroke={AUX_FINO} strokeWidth="0.9" /> : <ArcoCompas c={pt(c, x.c)} r={r} a1={a1} a2={a2} t={t} mostrarCompas={false} />}
          </g>,
        );
        if (j === o && t > 0 && t < 1) {
          const cp = poseCompas(pt(c, x.c), enCirculo(pt(c, x.c), r, lerp(a1, a2, t)));
          instrumento = (
            <g data-testid="bench-compas" pointerEvents="none">
              <Compas pose={cp.pose} open={cp.open} />
            </g>
          );
        }
        break;
      }
      case "recta": {
        const [a, b] = prolongar(pt(c, x.a), pt(c, x.b), ext, x.hasta ? pt(c, x.hasta) : undefined);
        nodos.push(<g key={key} opacity={luz(j)}><ReglaTrazando a={a} b={b} p={t} ext={0} color={AUX_FINO} w={0.9} /></g>);
        break;
      }
      case "perp":
        nodos.push(<AnimDesliza key={key} datos={{ recta: [pt(c, x.recta[0]), pt(c, x.recta[1])], punto: pt(c, x.punto), traza: [pt(c, x.traza[0]), pt(c, x.traza[1])], importantes: puntosImportantes(c) }} p={t} />);
        break;
      case "angulo": {
        if (instrumentoAngulo(x.obj)) {
          nodos.push(<AnimDesliza key={key} datos={datosAngulo(c, x)} p={t} />);
          break;
        }
        const largo = x.largo ?? 160;
        const v = pt(c, x.v);
        const fin = enCirculo(v, largo, x.base + (x.signo ?? 1) * x.obj);
        if (j === o && p < 0.5) instrumento = <TransportadorMarca v={v} base={x.base} objetivo={x.obj} signo={x.signo ?? 1} t={tramo(p, 0, 0.5)} />;
        if (j < o || p >= 0.5) nodos.push(<ReglaTrazando key={key} a={v} b={fin} p={j < o ? 1 : tramo(p, 0.5, 1)} ext={0} color={AUX} w={1.1} />);
        break;
      }
      case "paralelas": {
        const n = x.marcas.length;
        x.marcas.forEach((m, k) => {
          const sub = j < o ? 1 : tramo(p, k / n, (k + 1) / n);
          if (sub <= 0) return;
          const r = animParaleloEscuadra(pt(c, x.recta[0]), pt(c, x.recta[1]), pt(c, m), [pt(c, m), pt(c, x.cortes[k])], sub, "#6b7480", "cateto", puntosImportantes(c), { marcas: x.marcas.map((q) => pt(c, q)), trazos: x.marcas.map((q, i) => [pt(c, q), pt(c, x.cortes[i])] as [Pt, Pt]), k });
          nodos.push(<g key={`${key}-${k}`}>{r.nodos}</g>);
        });
        break;
      }
      case "lados": {
        const pts = x.pts.map((n) => pt(c, n));
        // con dos puntos es un solo segmento (no un polígono cerrado): una única pasada de regla
        const n = pts.length === 2 ? 1 : pts.length;
        if (t >= 0.97 || j < o) nodos.push(<Poli key={key} pts={pts} color={INK} w={3} fill={j === ultimoLados ? VERDE_RELLENO : "none"} />);
        else
          pts.slice(0, n).forEach((q, k) => {
            const sub = tramo(t, k / n, (k + 1) / n);
            if (sub > 0) nodos.push(<ReglaTrazando key={`${key}-${k}`} a={q} b={pts[(k + 1) % pts.length]} p={sub} ext={0} color={INK} w={3} />);
          });
        break;
      }
      case "solucion":
      case "curva":
      case "curvaPuntos":
      case "elipse":
      case "elipseConjugada": {
        const forma = formaDe(c, x);
        nodos.push(<FormaTrazo key={key} forma={forma} t={t} w={3} />);
        // las circunferencias y los arcos se trazan con el compás, no aparecen solos
        if (j === o && x.k === "solucion") instrumento = <CompasSobreForma forma={forma} t={t} />;
        break;
      }
      default:
        break;
    }
  });
  if (actual?.k === "medir") instrumento = <CompasEn n={pt(c, actual.de)} m={pt(c, actual.a)} opacidad={tramo(p, 0, 0.3)} />;

  return (
    <Lamina scene={`c-${id}`} block={block} step={step} setStep={setStep} label={c.titulo} titulo={c.titulo} testId={`bench-c-${id}`}>
      <BaseHoja c={c} visibles={visibles} />
      {nodos}
      {instrumento}
    </Lamina>
  );
}

/* ───────────── Práctica ───────────── */

type Meta = { op: Op; opIdx: number };

/** `c`: la construcción (rehecha si ya se ha elegido algún punto libre); `alElegir` se llama al tocar un punto libre. */
function defDe(id: ConstruccionId, c: Construccion = C(id), alElegir?: (n: string, p: Pt) => void): Def {
  const fases = fasesPractica(c);
  const meta: Meta[] = [];
  c.ops.forEach((o, i) => {
    if (marcaAutomatica(c, i)) return;
    if (o.k === "medir" && medirRepetido(c, i)) return;
    if (o.k === "medir" || o.k === "marca" || o.k === "recta" || o.k === "perp" || o.k === "angulo") meta.push({ op: o, opIdx: i });
    else if (o.k === "arco" || o.k === "circulo") meta.push({ op: o, opIdx: i }, { op: o, opIdx: i });
    else if (o.k === "paralelas") o.marcas.forEach(() => meta.push({ op: o, opIdx: i }));
  });
  const arcos = c.ops.filter((o): o is Extract<Op, { k: "arco" | "circulo" }> => o.k === "arco" || o.k === "circulo");
  const inicioFase = (opIdx: number) => meta.findIndex((m) => m.opIdx === opIdx);
  const faseActual = (est: Est) => meta[est.fase]?.op;
  const lados = c.ops.filter((o): o is Extract<Op, { k: "lados" }> => o.k === "lados");

  return {
    scene: `c-${id}-practica`,
    fases,
    trazoFino: true,
    grosorAuto: 3,
    extTrazo: c.ext ?? 30,
    hastaTrazo: (a, b) => {
      const o = c.ops.find((x) => x.k === "recta" && x.hasta && ((dist(pt(c, x.a), a) < 1 && dist(pt(c, x.b), b) < 1) || (dist(pt(c, x.a), b) < 1 && dist(pt(c, x.b), a) < 1))) as Extract<Op, { k: "recta" }> | undefined;
      return o?.hasta ? pt(c, o.hasta) : null;
    },
    reiniciarEscuadra: true,
    autoFormas: () => c.ops.filter((o): o is Extract<Op, { k: "solucion" | "curva" | "curvaPuntos" | "elipse" | "elipseConjugada" }> => o.k === "solucion" || o.k === "curva" || o.k === "curvaPuntos" || o.k === "elipse" || o.k === "elipseConjugada").map((o) => formaDe(c, o)),
    autoLados: () => lados.flatMap((l) => (l.pts.length === 2 ? [[pt(c, l.pts[0]), pt(c, l.pts[1])] as [Pt, Pt]] : l.pts.map((n, k) => [pt(c, n), pt(c, l.pts[(k + 1) % l.pts.length])] as [Pt, Pt]))),
    papel: (est: Est) => {
      const visibles = new Set<string>(c.dados);
      meta.forEach((m, f) => {
        if (m.op.k === "marca" && est.fase > f) visibles.add(m.op.p);
        if (m.op.k === "paralelas" && est.fase > f) {
          const k = meta.slice(0, f + 1).filter((x) => x.op === m.op).length - 1;
          visibles.add(m.op.cortes[k]);
        }
      });
      // los puntos simétricos aparecen solos cuando se completa la fase anterior a ellos
      c.ops.forEach((o, i) => {
        if (o.k !== "marca" || !o.sim) return;
        let f = -1;
        meta.forEach((m, idx) => { if (m.opIdx < i) f = idx; });
        if (est.fase > f) visibles.add(o.p);
      });
      const hecha = est.fase >= fases.length;
      return (
        <g>
          <BaseHoja c={c} visibles={visibles} />
          {c.ops.map((o, j) => {
            const f = inicioFase(j);
            if (f < 0 || est.fase <= f + (o.k === "arco" || o.k === "circulo" ? 1 : 0)) return null;
            if (o.k === "angulo" && !instrumentoAngulo(o.obj)) {
              const v = pt(c, o.v);
              return <Seg key={j} a={v} b={enCirculo(v, o.largo ?? 160, o.base + (o.signo ?? 1) * o.obj)} color={AUX} w={1.1} />;
            }
            if (o.k === "paralelas") {
              const hechas = meta.slice(0, est.fase).filter((x) => x.op === o).length;
              return (
                <g key={j}>
                  {o.marcas.slice(0, hechas).map((m, k) => (
                    <g key={k} data-testid="bench-paralela-trazada">
                      <Seg a={pt(c, m)} b={pt(c, o.cortes[k])} color="#6b7480" w={1.1} />
                    </g>
                  ))}
                </g>
              );
            }
            if (o.k === "circulo" && hecha) return <circle key={j} cx={pt(c, o.c)[0]} cy={pt(c, o.c)[1]} r={radioEn(c, j)} fill="none" stroke={AUX_FINO} strokeWidth="0.9" />;
            return null;
          })}
          {hecha ? lados.map((l, k) => <Poli key={`l${k}`} pts={l.pts.map((n) => pt(c, n))} color={INK} w={3} fill={k === lados.length - 1 ? VERDE_RELLENO : "none"} />) : null}
        </g>
      );
    },
    candidatos: (_est, idx) => {
      const o = arcos[idx];
      return o ? [pt(c, o.c)] : [];
    },
    medibles: (est) => {
      const o = faseActual(est);
      return o?.k === "medir" ? [pt(c, o.de), pt(c, o.a)] : [];
    },
    compasEspecial: (est, tipo) => (est.medida.length === 2 && tipo === "centro" ? { n: est.medida[0], m: est.medida[1] } : null),
    radioLim: () => [c.radioMin ?? 40, c.radioMax ?? 215],
    radioIni: () => 100,
    rhoIni: (n) => {
      const o = arcos[n];
      if (!o) return 0;
      if (o.k === "circulo") return -175;
      const [a1, a2] = angulosArco(c, o);
      return -(Math.abs(a2 - a1) / 2 + 8);
    },
    arco: (_est, n, _r, centro) => {
      const o = arcos[n];
      if (o.k === "circulo") return { centro, base: 0, signo: 1, rhoMin: -180, rhoMax: 180, req: [-170, 170] };
      const [a1, a2] = angulosArco(c, o);
      const half = Math.abs(a2 - a1) / 2;
      return { centro, base: (a1 + a2) / 2, signo: 1, rhoMin: -Math.min(half + 20, 178), rhoMax: Math.min(half + 20, 178), req: [-(half - 4), half - 4] };
    },
    lugar: (est) => {
      const o = faseActual(est);
      return o?.k === "marca" && o.libre ? (c.libres?.[o.p]?.lugar ?? null) : null;
    },
    elegir: (est, p) => {
      const o = faseActual(est);
      if (o?.k === "marca" && o.libre) alElegir?.(o.p, p);
    },
    cortes: (est) => {
      const o = faseActual(est);
      if (o?.k === "marca") return [pt(c, o.p)];
      if (o?.k === "recta") return [pt(c, o.a), pt(c, o.b)];
      return [];
    },
    perpendicular: (est) => {
      const o = faseActual(est)!;
      if (o.k === "angulo") return datosAngulo(c, o);
      const q = o as Extract<Op, { k: "perp" }>;
      return { recta: [pt(c, q.recta[0]), pt(c, q.recta[1])], punto: pt(c, q.punto), traza: [pt(c, q.traza[0]), pt(c, q.traza[1])], importantes: puntosImportantes(c) };
    },
    angulo: (est) => {
      const o = faseActual(est) as Extract<Op, { k: "angulo" }>;
      return { centro: pt(c, o.v), base: o.base, objetivo: o.obj, largo: o.largo ?? 160, signo: o.signo };
    },
    escuadra: (est) => {
      const o = faseActual(est) as Extract<Op, { k: "paralelas" }>;
      // el motor indexa los objetivos por el nº de fases «escuadra» ya hechas: se rellena con los de las operaciones previas
      const previas = c.ops.slice(0, c.ops.indexOf(o)).reduce((n, x) => n + (x.k === "paralelas" ? x.marcas.length : 0), 0);
      const propios = o.marcas.map((m, k) => ({ marca: pt(c, m), corte: pt(c, o.cortes[k]) }));
      return { recta: [pt(c, o.recta[0]), pt(c, o.recta[1])], objetivos: [...Array.from({ length: previas }, () => propios[0]), ...propios], importantes: puntosImportantes(c) };
    },
    miniArcos: (est) => {
      const out: { c: Pt; r: number; a: number }[] = [];
      c.ops.forEach((o, j) => {
        if (o.k !== "arco") return;
        const fin = finDeArco(c, j);
        const fase = fin >= 0 ? meta.findIndex((m) => m.opIdx === fin) : -1;
        if (fase >= 0 && est.fase > fase) out.push(...miniArcosDe(c, j));
      });
      return out;
    },
    ocultarArcos: (est) => {
      const out: number[] = [];
      // los arcos que ya han dado su punto se borran de la hoja
      let n0 = 0;
      c.ops.forEach((o, j) => {
        if (o.k === "arco" || o.k === "circulo") {
          if (o.k === "arco") {
            const fin = finDeArco(c, j);
            if (fin >= 0) {
              const fase = meta.findIndex((m) => m.opIdx === fin);
              if (fase >= 0 && est.fase > fase) out.push(n0);
            }
          }
          n0 += 1;
        }
      });
      c.ops.forEach((o, j) => {
        if (o.k !== "recta" || !o.limpia) return;
        const f = inicioFase(j);
        if (est.fase <= f) return;
        let n = 0;
        c.ops.forEach((y, k) => {
          if (y.k === "arco" || y.k === "circulo") {
            if (k < j && y.k === "arco") out.push(n);
            n += 1;
          }
        });
      });
      return out;
    },
    evaluar: () => ({ ok: true, mensaje: `Correcto: ${c.titulo.charAt(0).toLowerCase()}${c.titulo.slice(1)}. Las líneas auxiliares van finas y la figura, en trazo grueso.` }),
  };
}

export function ConstruccionPractica({ block, id }: { block: BenchBlock; id: ConstruccionId }) {
  // Con puntos libres, la construcción se rehace a partir del punto que toca el alumno (el resto sigue igual).
  const [c, setC] = useState<Construccion>(() => C(id));
  const def = useMemo(() => defDe(id, c, (n, p) => setC((actual) => actual.libres?.[n]?.con(p) ?? actual)), [id, c]);
  return <Practica block={block} def={def} vista={vista} />;
}

