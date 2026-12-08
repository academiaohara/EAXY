"use client";

import { ESCUADRA_L, applyPose, apoyarTriangulo, type Pose, type Pt } from "./geometry";
import { CARTABON_PTS, Cartabon, ESCUADRA_PTS, Escuadra } from "./instruments";
import { AMBAR, AZUL, Arco, INK } from "./scenes";

/**
 * Posiciones de escuadra y cartabón sobre una horizontal (figura 14 del libro). En 15° la escuadra se apoya con un cateto
 * sobre la hipotenusa del cartabón y se traza una horizontal por el extremo de ese cateto: el ángulo de 45° de la escuadra
 * se reparte en 30° (el del cartabón) y 15°. En 75° se da la vuelta a la escuadra y su vértice coincide con el del cartabón.
 */

export const BASE_Y = 300;
const MARCA = "#475569";

type Tipo = "escuadra" | "cartabon";
type Marca = { tipo: Tipo; i: 0 | 1 | 2; texto: string; r: number };
type Colocacion = { instrumentos: { tipo: Tipo; pose: Pose }[]; marcas: Marca[]; piv?: Pt };

const PTS = { escuadra: ESCUADRA_PTS, cartabon: CARTABON_PTS };
const hipotenusa = (pts: [Pt, Pt, Pt], pose: Pose): [Pt, Pt] => [applyPose(pose, pts[1]), applyPose(pose, pts[2])];
const dirTri = (pts: Pt[], i: number, j: number) => (Math.atan2(pts[j][1] - pts[i][1], pts[j][0] - pts[i][0]) * 180) / Math.PI;

/** Corte de la recta `p1`–`p2` con la horizontal y = BASE_Y. */
function corteBase(p1: Pt, p2: Pt): Pt {
  const t = (BASE_Y - p1[1]) / (p2[1] - p1[1]);
  return [p1[0] + (p2[0] - p1[0]) * t, BASE_Y];
}

function colocar(cfg: number): Colocacion {
  // piezas solas: el ángulo ya lo marca el arco de la figura
  if (cfg === 1) return { instrumentos: [{ tipo: "cartabon", pose: apoyarTriangulo(CARTABON_PTS, 0, 1, [250, BASE_Y], true) }], marcas: [] }; // 30° / 150°
  if (cfg === 2) return { instrumentos: [{ tipo: "escuadra", pose: apoyarTriangulo(ESCUADRA_PTS, 1, 0, [210, BASE_Y], true) }], marcas: [] }; // 45° / 135°
  if (cfg === 3) return { instrumentos: [{ tipo: "cartabon", pose: apoyarTriangulo(CARTABON_PTS, 0, 2, [250, BASE_Y], true) }], marcas: [] }; // 60° / 120°
  if (cfg === 5) return { instrumentos: [{ tipo: "escuadra", pose: apoyarTriangulo(ESCUADRA_PTS, 0, 1, [250, BASE_Y], true) }], marcas: [] }; // 135° / 45°
  // cfg 0 (15°/165°) y cfg 4 (75°/105°): el cartabón sobre su cateto largo y la escuadra con un cateto en su hipotenusa y su
  // vértice justo en el vértice de 30° del cartabón, que queda sobre la horizontal.
  const cart = apoyarTriangulo(CARTABON_PTS, 0, 1, [170, BASE_Y], true);
  const [H1, H2] = hipotenusa(CARTABON_PTS, cart);
  const largo = Math.hypot(H2[0] - H1[0], H2[1] - H1[1]);
  const h: Pt = [(H2[0] - H1[0]) / largo, (H2[1] - H1[1]) / largo];
  const angH = (Math.atan2(h[1], h[0]) * 180) / Math.PI;
  const sp = cfg === 0 ? 0 : ESCUADRA_L;
  const q: Pt = [H1[0] + h[0] * sp, H1[1] + h[1] * sp];
  const esc: Pose = cfg === 0 ? { x: q[0], y: q[1], rot: angH } : { x: q[0], y: q[1], rot: angH + 180, mirror: true };
  return {
    instrumentos: [
      { tipo: "cartabon", pose: cart },
      { tipo: "escuadra", pose: esc },
    ],
    marcas: cfg === 0 ? [] : [
      { tipo: "cartabon", i: 1, texto: "30°", r: 30 },
      { tipo: "escuadra", i: 1, texto: "45°", r: 46 },
    ],
    piv: H1,
  };
}

/** Arco de ángulo con la base en la horizontal (0° = hacia la derecha, sentido antihorario en pantalla). */
function ArcoBase({ o, de, a, r, color, text, dr }: { o: Pt; de: number; a: number; r: number; color: string; text: string; dr?: number }) {
  return <Arco v={o} a1={-de} a2={-a} r={r} color={color} text={text} dr={dr ?? 16} textSize={14} />;
}

/** El ángulo que usa la pieza, con su propio arco en el vértice y la cifra junto a ese arco (cada pieza, a su radio). */
function MarcaVertice({ marca, pose }: { marca: Marca; pose: Pose }) {
  const w = PTS[marca.tipo].map((p) => applyPose(pose, p));
  const { i } = marca;
  const j = (i + 1) % 3;
  const m = (i + 2) % 3;
  return <Arco v={w[i]} a1={dirTri(w, i, j)} a2={dirTri(w, i, m)} r={marca.r} color={MARCA} text={marca.texto} dr={13} textSize={13} halo />;
}

/**
 * 15°: una horizontal por el extremo del cateto de la escuadra que descansa en la hipotenusa del cartabón. Ahí el ángulo de
 * 45° de la escuadra (entre ese cateto y su hipotenusa) queda partido por la horizontal en 30° (alternos internos con el del
 * cartabón) y 15°.
 */
function Resta15({ pose }: { pose: Pose }) {
  const w = ESCUADRA_PTS.map((p) => applyPose(pose, p));
  const v = w[1];
  const abajo = dirTri(w, 1, 0); // el cateto, hacia el vértice común: 30° por debajo de la horizontal
  const arriba = dirTri(w, 1, 2); // la hipotenusa de la escuadra: 15° por encima
  const grados = Math.round(Math.abs(abajo));
  return (
    <g data-testid="bench-resta-15">
      <line x1="20" y1={v[1]} x2="600" y2={v[1]} stroke={INK} strokeWidth="1.3" />
      <Arco v={v} a1={0} a2={abajo} r={44} color={AZUL} text={`${grados}°`} dr={16} textSize={14} />
      <Arco v={v} a1={0} a2={arriba} r={62} color={AMBAR} text={`${Math.round(Math.abs(arriba))}°`} dr={16} textSize={14} />
      <Arco v={v} a1={arriba} a2={abajo} r={96} color={MARCA} text="45°" dr={16} textSize={14} />
    </g>
  );
}

export function PosicionAngulos({ cfg }: { cfg: number }) {
  const col = colocar(cfg);
  const poses = col.instrumentos.map((i) => i.pose);
  const medida = col.instrumentos[col.instrumentos.length - 1];
  const [p1, p2] = hipotenusa(PTS[medida.tipo], medida.pose);
  const corte = corteBase(p1, p2);
  const v: Pt = col.piv ?? corte;
  let phi = (Math.atan2(-(p2[1] - p1[1]), p2[0] - p1[0]) * 180) / Math.PI;
  phi = ((phi % 180) + 180) % 180;
  const r = Math.round(phi);
  const instrumentos = col.instrumentos.map((ins, n) => (ins.tipo === "cartabon" ? <Cartabon key={n} pose={ins.pose} /> : <Escuadra key={n} pose={ins.pose} />));

  if (cfg === 0) {
    return (
      <g data-testid="bench-posicion-angulos" data-angulo={r}>
        <line x1="20" y1={BASE_Y} x2="600" y2={BASE_Y} stroke={INK} strokeWidth="1.3" />
        {instrumentos}
        <Resta15 pose={poses[1]} />
      </g>
    );
  }

  const arriba = p1[1] < p2[1] ? p1 : p2;
  const dir: Pt = [arriba[0] - corte[0], arriba[1] - corte[1]];
  const l = Math.hypot(dir[0], dir[1]);
  const u: Pt = [dir[0] / l, dir[1] / l];
  const largo = Math.hypot(arriba[0] - v[0], arriba[1] - v[1]) + 50;
  const fin: Pt = [v[0] + u[0] * largo, v[1] + u[1] * largo];
  return (
    <g data-testid="bench-posicion-angulos" data-angulo={r}>
      <line x1="20" y1={BASE_Y} x2="600" y2={BASE_Y} stroke={INK} strokeWidth="1.3" />
      {instrumentos}
      <line x1={v[0]} y1={v[1]} x2={fin[0]} y2={fin[1]} stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
      <ArcoBase o={v} de={0} a={phi} r={52} color={AMBAR} text={`${r}°`} dr={14} />
      <ArcoBase o={v} de={phi} a={180} r={82} color={AZUL} text={`${180 - r}°`} dr={16} />
      {col.marcas.map((m, n) => (
        <MarcaVertice key={n} marca={m} pose={poses[col.instrumentos.findIndex((i) => i.tipo === m.tipo)]} />
      ))}
    </g>
  );
}
