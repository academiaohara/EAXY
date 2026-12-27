"use client";

import { CAL, q } from "../../uni-calc/dibujo";
import { AreaEntre, Grafica, Rotulo, Segmento } from "../../uni-calc/grafica";
import { FlechaPx, Lienzo, T } from "../../uni-myt/dibujo";
import { Bola, CotaPx } from "../../uni-myt/energia";
import { Bloque, Cuerda, FZ, Fuerza, Linea, Muelle, Polea, PuntoPx, Rampa, Superficie, enRampa, type Pt } from "../../uni-myt/escenas";

/** Figuras de los ejercicios del Tema 3 de Mecánica y Termodinámica (trabajo y energía). */

const RAD = Math.PI / 180;
/** Punto a distancia `r` de `c`, con el ángulo medido desde la vertical hacia abajo y positivo hacia la derecha. */
const polar = (c: Pt, r: number, ang: number): [number, number] => [c[0] + r * Math.sin(ang * RAD), c[1] + r * Math.cos(ang * RAD)];
const xy = (p: Pt) => `${q(p[0])},${q(p[1])}`;
const PISTA = { fill: "none", stroke: CAL.axis, strokeWidth: 2.6, strokeLinejoin: "round" } as const;

// ── Trabajo y potencia ────────────────────────────────────────────────────

export function CajaFig() {
  return (
    <Lienzo label="Caja de la que se tira con una cuerda a 30 grados por un suelo rugoso">
      <Superficie x1={30} y1={220} x2={450} y2={220} />
      <Bloque p={[120, 220]} w={92} h={66} label="10 kg" />
      <Fuerza p={[166, 187]} v={[112, -65]} color={FZ.T} label="60 N" off={[30, 0]} />
      <Linea a={[166, 187]} b={[270, 187]} />
      <T x={236} y={174} size={17} bold>30°</T>
      <CotaPx a={[120, 246]} b={[390, 246]} label="5 m" />
    </Lienzo>
  );
}

export function GraficaFig() {
  return (
    <Grafica label="Fuerza resultante en función de la posición: 5 N hasta 4 metros y bajada hasta cero en 6 metros" vista={{ xMin: -0.5, xMax: 7.2, yMin: -0.8, yMax: 6.6 }} xLabel="x (m)" yLabel="F (N)" xMarcas={[2, 4, 6].map((v) => ({ v, label: String(v) }))} yMarcas={[{ v: 5, label: "5" }]}>
      {(e) => (
        <>
          <AreaEntre e={e} f={(x) => (x <= 4 ? 5 : 2.5 * (6 - x))} a={0} b={6} color={CAL.g} />
          <Segmento e={e} a={[0, 5]} b={[4, 5]} color={CAL.g} width={3} />
          <Segmento e={e} a={[4, 5]} b={[6, 0]} color={CAL.g} width={3} />
          <Segmento e={e} a={[4, 0]} b={[4, 5]} color={CAL.muted} dashed />
          <Rotulo e={e} x={0.3} y={5.35} size={20} bold>A</Rotulo>
          <Rotulo e={e} x={4.1} y={5.35} size={20} bold>B</Rotulo>
          <Rotulo e={e} x={6.2} y={0.4} size={20} bold>C</Rotulo>
        </>
      )}
    </Grafica>
  );
}

// ── Energía potencial y conservación ──────────────────────────────────────

export function PenduloFig() {
  const O = [170, 34] as const;
  const a = polar(O, 210, 60);
  const b = polar(O, 210, 0);
  return (
    <Lienzo label="Péndulo de un metro apartado 60 grados de la vertical">
      <Superficie x1={120} y1={34} x2={220} y2={34} lado={-1} />
      <path d={`M${xy(b)} A210,210 0 0 0 ${xy(a)}`} fill="none" stroke={CAL.muted} strokeWidth={1.5} strokeDasharray="6 5" />
      <Linea a={O} b={b} />
      <Cuerda d={`M${xy(O)} L${xy(a)}`} />
      <Bola p={a} />
      <Bola p={b} dashed />
      <T x={198} y={94} size={18} bold>60°</T>
      <T x={286} y={78} size={18} bold color={CAL.muted}>1 m</T>
      <Linea a={[a[0], a[1]]} b={[432, a[1]]} />
      <Linea a={[190, b[1]]} b={[432, b[1]]} />
      <CotaPx a={[420, a[1]]} b={[420, b[1]]} label="h" />
    </Lienzo>
  );
}

export function CubetaFig() {
  return (
    <Lienzo label="Cubeta de 12 kg a 2 metros del suelo unida por una polea a un contrapeso de 4 kg en el suelo">
      <Superficie x1={120} y1={30} x2={320} y2={30} lado={-1} />
      <Superficie x1={60} y1={286} x2={440} y2={286} />
      <Linea a={[220, 30]} b={[220, 70]} color={CAL.ink} dashed={false} width={3} />
      <Cuerda d="M186,250 V70 A34,34 0 0 1 254,70 V122" />
      <Polea x={220} y={70} r={34} />
      <Bloque p={[186, 286]} w={56} h={38} label="4 kg" />
      <path d="M224,122 L284,122 L276,172 L232,172 Z" fill="#fde68a" stroke={CAL.ink} strokeWidth={1.8} strokeLinejoin="round" />
      <T x={254} y={154} size={17} bold>12 kg</T>
      <Linea a={[284, 172]} b={[360, 172]} />
      <CotaPx a={[350, 172]} b={[350, 286]} label="2 m" off={[56, 0]} />
    </Lienzo>
  );
}

// ── Energía con rozamiento ────────────────────────────────────────────────

export function SubidaFig() {
  const f = enRampa([50, 280], 30);
  const v = enRampa([0, 0], 30)(72);
  return (
    <Lienzo label="Bloque lanzado hacia arriba por un plano rugoso de 30 grados">
      <Rampa o={[50, 280]} L={440} ang={30} label="30°" />
      <Bloque p={f(130)} w={54} h={38} ang={30} label="m" />
      <Bloque p={f(340)} w={54} h={38} ang={30} dashed color={CAL.muted} />
      <Fuerza p={f(128, 58)} v={v} color={CAL.p} label="6 m/s" off={[-26, -12]} />
      <T x={f(235, -34)[0]} y={f(235, -34)[1]} size={18} bold color={CAL.muted}>d</T>
    </Lienzo>
  );
}

export function PersonaFig() {
  const f = enRampa([50, 280], 30);
  const v = enRampa([0, 0], 30)(84);
  return (
    <Lienzo label="Bloque de 5 kg empujado hacia arriba por un plano rugoso de 30 grados con 30 newtons">
      <Rampa o={[50, 280]} L={440} ang={30} label="30°" />
      <Bloque p={f(250)} w={84} h={64} ang={30} label="5 kg" />
      <Fuerza p={f(120, 32)} v={v} color={FZ.T} label="30 N" off={[-64, -26]} />
      <T x={f(400, 34)[0]} y={f(400, 34)[1]} size={18} bold color={CAL.bad}>μ = 0,08</T>
    </Lienzo>
  );
}

export function TrenFig() {
  const ruedas = (x: number, w: number) => [x + 22, x + w - 22].map((cx) => <circle key={cx} cx={cx} cy={206} r={11} fill="#cbd5e1" stroke={CAL.ink} strokeWidth={1.8} />);
  return (
    <Lienzo label="Tren con dos vagones de 50 toneladas y una locomotora de 40 toneladas">
      <Superficie x1={16} y1={218} x2={464} y2={218} />
      <line x1={140} y1={184} x2={320} y2={184} stroke={CAL.ink} strokeWidth={4} />
      {[26, 164].map((x) => (
        <g key={x}>
          <rect x={x} y={128} width={120} height={70} rx={4} fill="#dbeafe" stroke={CAL.f} strokeWidth={1.8} />
          {ruedas(x, 120)}
          <T x={x + 60} y={170} size={17} bold>5 · 10⁴ kg</T>
        </g>
      ))}
      <path d="M302,198 V118 H378 V146 H436 Q450,150 450,198 Z" fill="#fde68a" stroke={CAL.ink} strokeWidth={1.8} strokeLinejoin="round" />
      {ruedas(306, 138)}
      <T x={374} y={180} size={17} bold>4 · 10⁴ kg</T>
      <T x={155} y={112} size={18} bold color={FZ.T}>T₂</T>
      <T x={293} y={106} size={18} bold color={FZ.T}>T₁</T>
      <Fuerza p={[330, 76]} v={[84, 0]} color={CAL.p} label="54 km/h" off={[-40, -14]} />
    </Lienzo>
  );
}

// ── Muelles ───────────────────────────────────────────────────────────────

function MuelleRampa({ ang, label, fuerza, altura }: { ang: number; label: string; fuerza?: string; altura?: boolean }) {
  const O = [40, 284] as const;
  const L = 390;
  const f = enRampa(O, ang);
  const tope = [f(66, 0), f(66, 46)] as const;
  return (
    <Lienzo label={label}>
      <Rampa o={O} L={L} ang={ang} label={`${ang}°`} />
      <Linea a={tope[0]} b={tope[1]} color={CAL.ink} dashed={false} width={4} />
      <Muelle a={f(66, 21)} b={f(150, 21)} vueltas={7} />
      <Bloque p={f(180)} w={60} h={42} ang={ang} label="2 kg" />
      {fuerza && <Fuerza p={f(290, 21)} v={enRampa([0, 0], ang)(-74)} color={FZ.T} label={fuerza} off={[66, -46]} />}
      {altura && (
        <>
          <Bloque p={f(330)} w={60} h={42} ang={ang} dashed color={CAL.muted} />
          <Linea a={f(180)} b={[452, f(180)[1]]} />
          <Linea a={f(330)} b={[452, f(330)[1]]} />
          <CotaPx a={[440, f(330)[1]]} b={[440, f(180)[1]]} label="h" />
        </>
      )}
    </Lienzo>
  );
}

export const Muelle37Fig = () => <MuelleRampa ang={37} altura label="Bloque que comprime un muelle en un plano de 37 grados y sube una altura h" />;
export const Muelle30Fig = () => <MuelleRampa ang={30} fuerza="F" label="Bloque que comprime un muelle en un plano de 30 grados sujeto con una fuerza paralela al plano" />;
export const PresionadoFig = () => <MuelleRampa ang={30} fuerza="60 N" label="Bloque presionado con 60 newtons contra un resorte en un plano de 30 grados" />;

export function CaidaFig() {
  return (
    <Lienzo label="Masa que cae desde un metro y medio sobre un muelle vertical de medio metro">
      <Superficie x1={40} y1={284} x2={450} y2={284} />
      <Muelle a={[180, 284]} b={[180, 204]} vueltas={7} amp={14} />
      <line x1={158} y1={204} x2={202} y2={204} stroke={CAL.axis} strokeWidth={4} />
      <Bloque p={[180, 46]} w={36} h={28} />
      <Linea a={[80, 46]} b={[160, 46]} />
      <CotaPx a={[92, 46]} b={[92, 284]} label="1,5 m" off={[4, 0]} />
      <Linea a={[202, 204]} b={[260, 204]} />
      <CotaPx a={[248, 204]} b={[248, 284]} label="0,5 m" off={[24, 0]} anchor="start" />
      <Muelle a={[380, 284]} b={[380, 262]} vueltas={7} amp={14} />
      <Bloque p={[380, 260]} w={36} h={28} />
      <Linea a={[400, 261]} b={[440, 261]} />
      <CotaPx a={[430, 261]} b={[430, 284]} label="h" off={[24, 0]} anchor="start" />
    </Lienzo>
  );
}

export function MuellePoleaFig() {
  const O = [36, 290] as const;
  const f = enRampa(O, 37);
  const cima = f(410);
  const p = [cima[0] + 18, cima[1] - 14] as const;
  return (
    <Lienzo label="Bloque en un plano de 37 grados unido a un resorte por abajo y a un bloque que cuelga por arriba">
      <Rampa o={O} L={410} ang={37} label="37°" />
      <Linea a={f(80, 0)} b={f(80, 44)} color={CAL.ink} dashed={false} width={4} />
      <Muelle a={f(80, 21)} b={f(190, 21)} vueltas={8} />
      <Cuerda d={`M${xy(f(250, 21))} L${q(p[0] - 10)},${q(p[1] - 14)} A17,17 0 0 1 ${q(p[0] + 17)},${q(p[1])} V120`} />
      <Linea a={cima} b={p} color={CAL.ink} dashed={false} width={4} />
      <Polea x={p[0]} y={p[1]} r={17} />
      <Bloque p={f(220)} w={62} h={42} ang={37} label="m₁" />
      <Bloque p={[p[0] + 17, 176]} w={52} h={56} label="m₂" color={CAL.p} />
      <T x={f(130, 50)[0]} y={f(130, 50)[1]} size={18} bold color={CAL.muted}>k</T>
    </Lienzo>
  );
}

export function PlastilinaFig() {
  return (
    <Lienzo label="Bola de plastilina que cae desde 5 metros sobre un plato sostenido por un muelle">
      <Superficie x1={100} y1={290} x2={380} y2={290} />
      <Muelle a={[240, 290]} b={[240, 212]} vueltas={7} amp={18} />
      <rect x={176} y={200} width={128} height={12} rx={4} fill="#dbeafe" stroke={CAL.f} strokeWidth={1.8} />
      <T x={332} y={212} size={18} bold>2 kg</T>
      <Bola p={[240, 48]} r={19} color={CAL.g} />
      <T x={292} y={54} size={18} bold>4 kg</T>
      <FlechaPx x1={240} y1={76} x2={240} y2={130} color={CAL.p} width={3} />
      <Linea a={[130, 67]} b={[218, 67]} />
      <Linea a={[130, 200]} b={[174, 200]} />
      <CotaPx a={[142, 67]} b={[142, 200]} label="5 m" />
      <T x={280} y={258} size={18} bold color={CAL.muted}>k</T>
    </Lienzo>
  );
}

// ── Pistas circulares ─────────────────────────────────────────────────────

/** Rampa recta y rizo. `h` y `r` son las alturas en píxeles. */
function RampaRizo({ h, r, label, hLabel, rLabel }: { h: number; r: number; label: string; hLabel: string; rLabel: string }) {
  const [cx, y] = [348, 286];
  return (
    <Lienzo label={label}>
      <path d={`M70,${y - h} L212,${y - 24} Q226,${y} 254,${y} L${cx},${y}`} {...PISTA} />
      <circle cx={cx} cy={y - r} r={r} {...PISTA} />
      <Bola p={[84, y - h + 4]} r={11} />
      <PuntoPx p={[cx, y - r]} />
      <Linea a={[cx, y - r]} b={[cx + r, y - r]} />
      <T x={cx + r / 2} y={y - r - 10} size={18} bold color={CAL.muted}>{rLabel}</T>
      <Linea a={[30, y]} b={[230, y]} />
      <CotaPx a={[50, y - h + 4]} b={[50, y]} label={hLabel} off={[hLabel.length > 2 ? 22 : 26, 0]} anchor="start" />
    </Lienzo>
  );
}

export const RizoAlturaFig = () => <RampaRizo h={222} r={74} hLabel="1,5 m" rLabel="0,5 m" label="Bola que baja de metro y medio y entra en un rizo de medio metro de radio" />;
export const MinimaFig = () => <RampaRizo h={222} r={86} hLabel="h" rLabel="R" label="Bloque que baja desde una altura h y entra en un lazo circular de radio R" />;

export function DesnivelFig() {
  const [cx, y, r] = [310, 290, 78];
  return (
    <Lienzo label="Bola que sale por encima del punto más alto de una circunferencia">
      <path d={`M60,48 C70,220 180,${y} ${cx},${y}`} {...PISTA} />
      <circle cx={cx} cy={y - r} r={r} {...PISTA} />
      <Bola p={[74, 48]} />
      <T x={44} y={40} size={19} bold>P</T>
      <PuntoPx p={[cx, y - r]} />
      <Linea a={[cx, y - r]} b={[cx + r, y - r]} />
      <T x={cx + r / 2} y={y - r - 10} size={18} bold color={CAL.muted}>R</T>
      <Linea a={[88, 48]} b={[440, 48]} />
      <Linea a={[cx, y - 2 * r]} b={[440, y - 2 * r]} />
      <CotaPx a={[424, 48]} b={[424, y - 2 * r]} label="a" />
    </Lienzo>
  );
}

export function SubePistaFig() {
  const C = [250, 100] as const;
  const p = polar(C, 172, 55);
  return (
    <Lienzo label="Partícula que llega por un plano y sube por una pista circular hasta el punto P">
      <Superficie x1={30} y1={286} x2={250} y2={286} />
      <path d={`M250,286 A186,186 0 0 0 ${xy(polar(C, 186, 105))}`} {...PISTA} />
      <Bola p={[90, 273]} />
      <Fuerza p={[108, 273]} v={[70, 0]} color={CAL.p} label="v₀" off={[6, -12]} />
      <Linea a={C} b={[250, 286]} />
      <Linea a={C} b={p} />
      <PuntoPx p={C} />
      <Bola p={p} />
      <T x={274} y={164} size={19} bold>φ</T>
      <T x={232} y={196} size={18} bold color={CAL.muted}>R</T>
      <T x={p[0] + 40} y={p[1] + 18} size={19} bold>P</T>
    </Lienzo>
  );
}

export function CupulaFig() {
  const C = [120, 280] as const;
  const b = polar(C, 212, 180 - 40);
  return (
    <Lienzo label="Masa que resbala por fuera de una pista circular desde el punto más alto">
      <path d={`M120,80 A200,200 0 0 1 320,280 L120,280 Z`} fill="#e2e8f0" stroke={CAL.axis} strokeWidth={2.4} />
      <Bola p={[120, 68]} dashed />
      <Linea a={C} b={[120, 80]} />
      <Linea a={C} b={polar(C, 200, 140)} />
      <Bola p={b} />
      <T x={96} y={62} size={19} bold>A</T>
      <T x={b[0] + 26} y={b[1] - 4} size={19} bold>B</T>
      <T x={142} y={200} size={19} bold>θ</T>
      <T x={206} y={204} size={18} bold color={CAL.muted}>R</T>
    </Lienzo>
  );
}

// ── Problemas encadenados ─────────────────────────────────────────────────

export function TresTramosFig() {
  const f = enRampa([170, 270], 30);
  const c = f(210);
  const O = [c[0] + 110 * Math.sin(30 * RAD), c[1] + 110 * Math.cos(30 * RAD)] as const;
  const d = [O[0], O[1] - 110] as const;
  return (
    <Lienzo label="Muelle, tramo horizontal, plano de 30 grados y arco circular">
      <Superficie x1={24} y1={226} x2={24} y2={270} />
      <path d={`M24,270 L170,270 L${xy(c)} A110,110 0 0 1 ${xy(d)}`} {...PISTA} />
      <Muelle a={[24, 254]} b={[72, 254]} vueltas={6} />
      <Bloque p={[88, 270]} w={32} h={30} label="m" />
      <Linea a={O} b={c} />
      <Linea a={O} b={d} />
      <Linea a={[170, 270]} b={[430, 270]} />
      <T x={88} y={296} size={18} bold>A</T>
      <T x={170} y={296} size={18} bold>B</T>
      <T x={c[0] - 12} y={c[1] - 12} size={18} bold>C</T>
      <T x={d[0] + 6} y={d[1] - 12} size={18} bold>D</T>
      <T x={226} y={262} size={17} bold>30°</T>
      <T x={238} y={204} size={17} bold color={CAL.bad}>rugoso</T>
      <T x={O[0] + 40} y={O[1] - 46} size={17} bold color={CAL.muted}>1,75 m</T>
      <CotaPx a={[c[0], c[1] + 4]} b={[c[0], 270]} label="2 m" />
    </Lienzo>
  );
}

export function CimaFig() {
  const O = [24, 288] as const;
  const f = enRampa(O, 30);
  const b = f(270);
  const C = [b[0] + 150 * Math.sin(30 * RAD), b[1] + 150 * Math.cos(30 * RAD)] as const;
  const c = [C[0] + 75, b[1]] as const;
  return (
    <Lienzo label="Muelle y bloque en un plano de 30 grados que acaba en un arco de 60 grados">
      <path d={`M${xy(O)} L${xy(b)} A150,150 0 0 1 ${xy(c)} V288 Z`} fill="#e2e8f0" />
      <path d={`M${xy(O)} L${xy(b)} A150,150 0 0 1 ${xy(c)}`} {...PISTA} />
      <Linea a={f(44, 0)} b={f(44, 38)} color={CAL.ink} dashed={false} width={4} />
      <Muelle a={f(44, 18)} b={f(100, 18)} vueltas={6} />
      <Bloque p={f(124)} w={46} h={36} ang={30} />
      <Linea a={C} b={b} />
      <Linea a={C} b={c} />
      <T x={f(124, 58)[0]} y={f(124, 58)[1]} size={19} bold>A</T>
      <T x={b[0] - 12} y={b[1] - 12} size={19} bold>B</T>
      <T x={c[0] + 18} y={c[1] - 4} size={19} bold>C</T>
      <T x={C[0]} y={C[1] - 50} size={18} bold>60°</T>
      <T x={262} y={250} size={17} bold color={CAL.muted}>50 m</T>
      <T x={104} y={278} size={17} bold>30°</T>
      <T x={f(200, -26)[0]} y={f(200, -26)[1]} size={17} bold color={CAL.muted}>10 m</T>
    </Lienzo>
  );
}

export function MuelleRizoFig() {
  return (
    <Lienzo label="Resorte, rizo de medio metro de radio y tramo final rugoso">
      <Superficie x1={24} y1={230} x2={24} y2={280} />
      <line x1={24} y1={280} x2={290} y2={280} stroke={CAL.axis} strokeWidth={2.6} />
      <Superficie x1={290} y1={280} x2={460} y2={280} />
      <circle cx={230} cy={180} r={100} {...PISTA} />
      <Muelle a={[24, 264]} b={[68, 264]} vueltas={6} />
      <Bloque p={[84, 280]} w={32} h={30} />
      <PuntoPx p={[230, 180]} />
      <Linea a={[230, 180]} b={[330, 180]} />
      <T x={280} y={170} size={17} bold color={CAL.muted}>0,5 m</T>
      <T x={84} y={306} size={19} bold>A</T>
      <T x={230} y={306} size={19} bold>B</T>
      <T x={230} y={68} size={19} bold>C</T>
      <T x={400} y={262} size={17} bold color={CAL.bad}>μ = 0,2</T>
    </Lienzo>
  );
}

export function BucleFig() {
  const C = [130, 170] as const;
  const b = [C[0] - 104 * Math.sin(60 * RAD), C[1] - 104 * Math.cos(60 * RAD)] as const;
  return (
    <Lienzo label="Muelle, tres metros de suelo rugoso y un bucle de 60 centímetros de radio">
      <circle cx={C[0]} cy={C[1]} r={104} {...PISTA} />
      <Superficie x1={130} y1={274} x2={352} y2={274} />
      <line x1={352} y1={274} x2={456} y2={274} stroke={CAL.axis} strokeWidth={2.4} />
      <Superficie x1={456} y1={222} x2={456} y2={274} lado={-1} />
      <Bloque p={[356, 274]} w={36} h={32} label="m" />
      <Muelle a={[456, 258]} b={[374, 258]} vueltas={7} />
      <Linea a={C} b={b} />
      <Linea a={C} b={[C[0], C[1] - 104]} />
      <PuntoPx p={C} />
      <PuntoPx p={b} r={5} />
      <T x={b[0] - 16} y={b[1] - 4} size={19} bold>B</T>
      <T x={130} y={56} size={19} bold>C</T>
      <T x={130} y={302} size={19} bold>A</T>
      <T x={102} y={128} size={17} bold>60°</T>
      <T x={166} y={176} size={17} bold color={CAL.muted}>60 cm</T>
      <CotaPx a={[146, 294]} b={[356, 294]} label="3 m" />
      <T x={416} y={232} size={18} bold color={CAL.muted}>k</T>
    </Lienzo>
  );
}

export function ArcoPlanoFig() {
  const C = [200, 76] as const;
  const R = 200;
  const b = polar(C, R, 20);
  const fin = polar(C, R, 40);
  const alto = [fin[0] + 130 * Math.cos(40 * RAD), fin[1] - 130 * Math.sin(40 * RAD)] as const;
  return (
    <Lienzo label="Resorte, un metro de suelo rugoso, arco de dos metros de radio y plano de 40 grados">
      <Superficie x1={30} y1={226} x2={30} y2={276} />
      <Superficie x1={30} y1={276} x2={200} y2={276} />
      <path d={`M200,276 A${R},${R} 0 0 0 ${xy(fin)} L${xy(alto)}`} {...PISTA} />
      <Muelle a={[30, 260]} b={[72, 260]} vueltas={6} />
      <Bloque p={[90, 276]} w={36} h={32} label="m" />
      <Linea a={C} b={[200, 276]} />
      <Linea a={C} b={b} />
      <Linea a={C} b={fin} />
      <Linea a={fin} b={[fin[0] + 110, fin[1]]} />
      <PuntoPx p={b} r={5} />
      <T x={90} y={302} size={18} bold>A</T>
      <T x={200} y={302} size={18} bold>O</T>
      <T x={b[0] + 6} y={b[1] + 26} size={18} bold>B</T>
      <T x={226} y={216} size={17} bold>20°</T>
      <T x={fin[0] + 72} y={fin[1] - 14} size={17} bold>40°</T>
      <T x={290} y={130} size={17} bold color={CAL.muted}>2 m</T>
      <T x={145} y={256} size={17} bold color={CAL.bad}>1 m</T>
    </Lienzo>
  );
}

export function PlanoMuelleFig() {
  const f = enRampa([290, 266], 57);
  const a = f(240);
  return (
    <Lienzo label="Bloque que baja un plano de 57 grados, cruza un suelo rugoso y comprime un resorte">
      <Rampa o={[290, 266]} L={262} ang={57} label="57°" />
      <Superficie x1={30} y1={266} x2={290} y2={266} />
      <Superficie x1={30} y1={214} x2={30} y2={266} />
      <Muelle a={[30, 248]} b={[112, 248]} vueltas={8} />
      <line x1={112} y1={232} x2={112} y2={264} stroke={CAL.axis} strokeWidth={4} />
      <Bloque p={a} w={42} h={32} ang={57} />
      <T x={a[0] - 52} y={a[1]} size={19} bold>A</T>
      <T x={290} y={296} size={19} bold>B</T>
      <CotaPx a={[112, 286]} b={[274, 286]} label="3 m" />
      <T x={196} y={226} size={17} bold color={CAL.bad}>μ = 0,30</T>
      <Linea a={a} b={[462, a[1]]} />
      <CotaPx a={[452, a[1]]} b={[452, 266]} label="h" off={[18, 0]} anchor="start" />
    </Lienzo>
  );
}

export function ElevadorFig() {
  const [y, R] = [270, 82];
  return (
    <Lienzo label="Muelle, tramo rugoso, cuarto de circunferencia y subida en vertical">
      <Superficie x1={24} y1={220} x2={24} y2={y} />
      <line x1={24} y1={y} x2={130} y2={y} stroke={CAL.axis} strokeWidth={2.4} />
      <Superficie x1={130} y1={y} x2={290} y2={y} />
      <path d={`M290,${y} A${R},${R} 0 0 0 ${290 + R},${y - R}`} {...PISTA} />
      <Muelle a={[24, y - 11]} b={[82, y - 11]} vueltas={7} />
      <Bola p={[94, y - 11]} r={11} />
      <Linea a={[290, y - R]} b={[290, y]} />
      <Linea a={[290, y - R]} b={polar([290, y - R], R, 50)} />
      <Linea a={[290 + R - 11, y - R]} b={[290 + R - 11, 44]} />
      <Bola p={[290 + R - 11, 38]} r={11} dashed />
      <T x={130} y={y + 28} size={19} bold>1</T>
      <T x={290} y={y + 28} size={19} bold>2</T>
      <T x={290 + R + 16} y={y - R + 6} size={19} bold>3</T>
      <T x={290 + R - 38} y={44} size={19} bold>4</T>
      <T x={304} y={y - R + 48} size={18} bold>φ</T>
      <T x={334} y={y - R + 24} size={18} bold color={CAL.muted}>R</T>
      <T x={210} y={y - 16} size={18} bold color={CAL.bad}>d; μ</T>
      <Linea a={[290 + R + 4, 38]} b={[444, 38]} />
      <Linea a={[296, y]} b={[444, y]} />
      <CotaPx a={[434, 38]} b={[434, y]} label="h" />
    </Lienzo>
  );
}

export function CanastaFig() {
  const C = [220, 130] as const;
  const p4 = polar(C, 130, 32);
  return (
    <Lienzo label="Muelle, suelo rugoso, arco corto y tiro parabólico hasta una canasta">
      <Superficie x1={24} y1={210} x2={24} y2={260} />
      <line x1={24} y1={260} x2={110} y2={260} stroke={CAL.axis} strokeWidth={2.4} />
      <Superficie x1={110} y1={260} x2={220} y2={260} />
      <path d={`M220,260 A130,130 0 0 0 ${xy(p4)}`} {...PISTA} />
      <Muelle a={[24, 249]} b={[70, 249]} vueltas={6} />
      <Bola p={[82, 249]} r={11} />
      <Linea a={C} b={[220, 260]} />
      <Linea a={C} b={p4} />
      <path d={`M${xy(p4)} Q352,96 416,${q(p4[1])}`} fill="none" stroke={CAL.muted} strokeWidth={1.8} strokeDasharray="6 5" />
      <path d={`M398,${q(p4[1])} L406,${q(p4[1] + 34)} L426,${q(p4[1] + 34)} L434,${q(p4[1])}`} fill="#fde68a" stroke={CAL.ink} strokeWidth={1.8} strokeLinejoin="round" />
      <T x={220} y={288} size={19} bold>3</T>
      <T x={p4[0] + 14} y={p4[1] + 18} size={19} bold>4</T>
      <T x={352} y={148} size={19} bold>5</T>
      <T x={246} y={228} size={17} bold>20°</T>
      <T x={278} y={166} size={17} bold color={CAL.muted}>15 cm</T>
      <T x={164} y={242} size={17} bold color={CAL.bad}>1,25 m</T>
      <CotaPx a={[234, 288]} b={[416, 288]} label="x" />
    </Lienzo>
  );
}

export function ProyectilFig() {
  return (
    <Lienzo label="Objeto colgado de un muelle a 7 metros del suelo y proyectil lanzado a 10 metros">
      <Superficie x1={30} y1={270} x2={450} y2={270} />
      <Superficie x1={320} y1={36} x2={420} y2={36} lado={-1} />
      <Muelle a={[370, 36]} b={[370, 222]} vueltas={13} />
      <Bola p={[370, 232]} color={CAL.g} />
      <T x={400} y={226} size={19} bold>P</T>
      <Bola p={[76, 258]} r={9} />
      <Fuerza p={[84, 252]} v={[78, -34]} color={CAL.p} label="v₀" off={[-34, -12]} />
      <path d="M170,218 Q262,186 352,230" fill="none" stroke={CAL.muted} strokeWidth={1.8} strokeDasharray="6 5" />
      <T x={56} y={250} size={19} bold>O</T>
      <T x={144} y={262} size={18} bold>α</T>
      <CotaPx a={[76, 288]} b={[370, 288]} label="10 m" />
      <CotaPx a={[438, 36]} b={[438, 270]} label="7 m" />
    </Lienzo>
  );
}

export function ValleCrestaFig() {
  const R = 140;
  const C = [312, 128] as const;
  const s = polar(C, R, -30);
  const b = polar(C, R, 30);
  const a = [56, s[1] - (s[0] - 56) * Math.tan(30 * RAD)] as const;
  const c = [b[0] + R / 2, b[1] - R * (1 - Math.cos(30 * RAD))] as const;
  const perfil = `M${xy(a)} L${xy(s)} A${R},${R} 0 0 0 ${xy(b)} A${R},${R} 0 0 1 ${xy(c)}`;
  return (
    <Lienzo label="Rampa de 30 grados, valle circular de radio R y cresta del mismo radio, con B al empezar la cresta y C en lo más alto">
      <path d={`${perfil} V296 H56 Z`} fill="#e2e8f0" />
      <path d={perfil} {...PISTA} />
      <Linea a={C} b={s} />
      <Linea a={C} b={b} />
      <Linea a={C} b={[C[0], C[1] + R]} />
      <Bola p={[a[0] + 5, a[1] - 10]} r={10} />
      <PuntoPx p={b} r={5} />
      <PuntoPx p={c} r={5} />
      <CotaPx a={[36, a[1]]} b={[36, C[1] + R]} label="" />
      <T x={18} y={(a[1] + C[1] + R) / 2 + 6} size={18} bold>h</T>
      <T x={a[0] + 8} y={a[1] - 28} size={19} bold>A</T>
      <T x={b[0] + 8} y={b[1] - 14} size={19} bold>B</T>
      <T x={c[0]} y={c[1] - 14} size={19} bold>C</T>
      <T x={C[0] - 27} y={C[1] + 100} size={16} bold>30°</T>
      <T x={C[0] + 27} y={C[1] + 100} size={16} bold>30°</T>
      <T x={C[0] + 54} y={C[1] + 54} size={18} bold color={CAL.muted}>R</T>
    </Lienzo>
  );
}
