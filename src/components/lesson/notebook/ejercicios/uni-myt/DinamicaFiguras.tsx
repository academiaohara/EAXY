"use client";

import { CAL, q } from "../../uni-calc/dibujo";
import { FlechaPx, Lienzo, T } from "../../uni-myt/dibujo";
import { Bloque, Cuerda, FZ, Fuerza, Linea, Muelle, Polea, PuntoPx, Rampa, Superficie, enRampa, type Pt } from "../../uni-myt/escenas";

/** Figuras de los ejercicios del Tema 2 de Mecánica y Termodinámica (dinámica de la partícula). */

const xy = (p: Pt) => `${q(p[0])},${q(p[1])}`;

/** Cota vertical entre dos alturas, con el rótulo a la izquierda. */
function Cota({ x, y1, y2, label }: { x: number; y1: number; y2: number; label: string }) {
  const m = (y1 + y2) / 2;
  return (
    <g>
      <FlechaPx x1={x} y1={m} x2={x} y2={y1} color={CAL.muted} width={1.4} />
      <FlechaPx x1={x} y1={m} x2={x} y2={y2} color={CAL.muted} width={1.4} />
      <T x={x - 10} y={m + 6} size={18} bold color={CAL.muted} anchor="end">{label}</T>
    </g>
  );
}

// ── Leyes de Newton y rozamiento ──────────────────────────────────────────

export function LamparaFig() {
  return (
    <Lienzo label="Lámpara colgada de dos cables que forman 30 y 45 grados con el techo">
      <Superficie x1={30} y1={50} x2={450} y2={50} lado={-1} />
      <Cuerda d="M60,50 L260,165 L375,50" />
      <Cuerda d="M260,165 V205" />
      <path d="M232,238 L246,205 L274,205 L288,238 Z" fill="#fde68a" stroke={CAL.ink} strokeWidth={1.8} strokeLinejoin="round" />
      <T x={122} y={74} size={17} bold>30°</T>
      <T x={322} y={78} size={17} bold>45°</T>
      <T x={150} y={136} size={19} bold color={FZ.T}>T₁</T>
      <T x={336} y={128} size={19} bold color={FZ.T}>T₂</T>
      <T x={260} y={266} size={18} bold>10 kg</T>
    </Lienzo>
  );
}

export function ArrastreFig() {
  return (
    <Lienzo label="Dos bloques unidos por una cuerda; una fuerza horizontal tira del segundo">
      <Superficie x1={30} y1={220} x2={450} y2={220} />
      <Cuerda d="M130,190 H220" />
      <Bloque p={[90, 220]} w={80} h={60} label="m₁" />
      <Bloque p={[270, 220]} w={100} h={72} label="m₂" color={CAL.p} />
      <Fuerza p={[320, 190]} v={[90, 0]} color={FZ.T} label="F" off={[18, 6]} />
    </Lienzo>
  );
}

export function ParedFig() {
  return (
    <Lienzo label="Bloque apretado contra una pared vertical que cae de 5 a 2 metros de altura">
      <Superficie x1={320} y1={24} x2={320} y2={286} lado={-1} />
      <Superficie x1={60} y1={286} x2={320} y2={286} />
      <Linea a={[120, 86]} b={[270, 86]} />
      <Linea a={[170, 206]} b={[270, 206]} />
      <Bloque p={[295, 86]} w={50} h={44} label="m" />
      <Bloque p={[295, 206]} w={50} h={44} dashed color={CAL.muted} />
      <Fuerza p={[196, 62]} v={[74, 0]} color={FZ.T} label="F" off={[-84, 6]} />
      <Cota x={128} y1={86} y2={286} label="5 m" />
      <Cota x={206} y1={206} y2={286} label="2 m" />
    </Lienzo>
  );
}

// ── Plano inclinado ───────────────────────────────────────────────────────

export function BarraFig() {
  const f = enRampa([50, 280], 28);
  return (
    <Lienzo label="Dos bloques unidos por una barra rígida en un plano inclinado">
      <Rampa o={[50, 280]} L={420} ang={28} label="α" />
      <line x1={q(f(150, 22)[0])} y1={q(f(150, 22)[1])} x2={q(f(270, 22)[0])} y2={q(f(270, 22)[1])} stroke={CAL.ink} strokeWidth={5} />
      <Bloque p={f(150)} w={66} h={44} ang={28} label="M" />
      <Bloque p={f(275)} w={52} h={44} ang={28} label="m" color={CAL.p} />
    </Lienzo>
  );
}

export function RampaAceleradaFig() {
  const f = enRampa([370, 270], 32, -1);
  return (
    <Lienzo label="Objeto sobre la cara inclinada de una rampa que acelera hacia la derecha">
      <Superficie x1={30} y1={270} x2={450} y2={270} />
      <Rampa o={[370, 270]} L={330} ang={32} dir={-1} label="θ" />
      <Bloque p={f(180)} w={58} h={42} ang={32} dir={-1} label="m" />
      <Fuerza p={[320, 130]} v={[84, 0]} color={FZ.a} label="a" off={[16, 6]} />
    </Lienzo>
  );
}

// ── Cuerdas y poleas ──────────────────────────────────────────────────────

export function PolipastosFig() {
  const peso = (x: number, y: number, cuerda: number) => (
    <>
      <Cuerda d={`M${x},${cuerda} V${y}`} />
      <Bloque p={[x, y + 34]} w={38} h={34} label="P" />
    </>
  );
  return (
    <Lienzo label="Cuatro montajes de poleas que sostienen el mismo peso">
      <Superficie x1={20} y1={34} x2={462} y2={34} lado={-1} />
      <Linea a={[62, 34]} b={[62, 84]} color={CAL.ink} dashed={false} width={2} />
      <Cuerda d="M44,200 V84 A18,18 0 0 1 80,84 V130" />
      <Polea x={62} y={84} r={16} />
      <Bloque p={[44, 234]} w={38} h={34} label="P" />
      <Fuerza p={[80, 126]} v={[0, 56]} color={FZ.T} label="F₁" off={[10, 22]} />

      <Cuerda d="M142,34 V180 A18,18 0 0 0 178,180 V130" />
      <Polea x={160} y={180} r={16} />
      {peso(160, 232, 180)}
      <Fuerza p={[178, 134]} v={[0, -56]} color={FZ.T} label="F₂" off={[18, 8]} />

      <Linea a={[290, 34]} b={[290, 84]} color={CAL.ink} dashed={false} width={2} />
      <Cuerda d="M236,34 V180 A18,18 0 0 0 272,180 V84 A18,18 0 0 1 308,84 V130" />
      <Polea x={254} y={180} r={16} />
      <Polea x={290} y={84} r={16} />
      {peso(254, 232, 180)}
      <Fuerza p={[308, 126]} v={[0, 56]} color={FZ.T} label="F₃" off={[6, 22]} />

      <Cuerda d="M366,34 V200 A18,18 0 0 0 402,200 V130" />
      <Cuerda d="M384,34 V130 A18,18 0 0 0 420,130 V110" />
      <Polea x={384} y={200} r={16} />
      <Polea x={402} y={130} r={16} />
      {peso(384, 240, 200)}
      <Fuerza p={[420, 114]} v={[0, -56]} color={FZ.T} label="F₄" off={[18, 8]} />
    </Lienzo>
  );
}

export function SueloFig() {
  return (
    <Lienzo label="Un bloque en el suelo, del que se tira, unido por dos poleas a otro que cuelga">
      <Superficie x1={60} y1={266} x2={456} y2={266} />
      <Superficie x1={40} y1={34} x2={180} y2={34} lado={-1} />
      <Linea a={[106, 34]} b={[106, 84]} color={CAL.ink} dashed={false} width={2} />
      <Linea a={[150, 220]} b={[150, 266]} color={CAL.ink} dashed={false} width={2} />
      <Cuerda d="M300,242 H150 A22,22 0 0 1 128,220 V84 A22,22 0 0 0 84,84 V170" />
      <Polea x={106} y={84} r={20} />
      <Polea x={150} y={220} r={20} />
      <Bloque p={[84, 210]} w={48} h={40} label="m₂" color={CAL.p} />
      <Bloque p={[330, 266]} w={74} h={48} label="m₁" />
      <Fuerza p={[367, 242]} v={[70, 0]} color={FZ.T} label="F" off={[4, -14]} />
    </Lienzo>
  );
}

export function MovilFig() {
  return (
    <Lienzo label="El bloque A cuelga de una polea móvil y el bloque B, del extremo de la cuerda que pasa por una polea fija">
      <Superficie x1={110} y1={34} x2={370} y2={34} lado={-1} />
      <Linea a={[258, 34]} b={[258, 84]} color={CAL.ink} dashed={false} width={2} />
      <Cuerda d="M174,34 V166 A28,28 0 0 0 230,166 V84 A28,28 0 0 1 286,84 V180" />
      <Cuerda d="M202,166 V224" />
      <Polea x={202} y={166} r={26} />
      <Polea x={258} y={84} r={26} />
      <Bloque p={[202, 278]} w={78} h={54} label="A" />
      <Bloque p={[286, 222]} w={56} h={42} label="B" color={CAL.p} />
      <T x={150} y={258} size={17} bold color={CAL.muted} anchor="end">1000 N</T>
      <T x={326} y={207} size={17} bold color={CAL.muted} anchor="start">400 N</T>
    </Lienzo>
  );
}

/** Rampa con una polea arriba y un cuerpo que cuelga; `abajo` añade otro que cuelga del extremo inferior. */
function RampaPolea({ label, o, L, ang, s, bloque, cuelga, angulo, ext = 16, y, abajo }: { label: string; o: Pt; L: number; ang: number; s: number; bloque: string; cuelga: string; angulo: string; ext?: number; y: number; abajo?: { label: string; y: number } }) {
  const f = enRampa(o, ang);
  const [c, t] = [f(L + ext, 6), f(L + ext, 22)];
  const [c2, t2] = [f(-ext, 6), f(-ext, 22)];
  return (
    <Lienzo label={label}>
      <Rampa o={o} L={L} ang={ang} label={angulo} />
      <Linea a={f(L)} b={c} color={CAL.ink} dashed={false} width={3} />
      <Cuerda d={`M${xy(f(s, 22))} L${xy(t)} A16,16 0 0 1 ${q(c[0] + 16)},${q(c[1])} V${y}`} />
      <Polea x={c[0]} y={c[1]} r={15} />
      {abajo && (
        <>
          <Linea a={f(0)} b={c2} color={CAL.ink} dashed={false} width={3} />
          <Cuerda d={`M${xy(f(s, 22))} L${xy(t2)} A16,16 0 0 0 ${q(c2[0] - 16)},${q(c2[1])} V${abajo.y}`} />
          <Polea x={c2[0]} y={c2[1]} r={15} />
          <Bloque p={[c2[0] - 16, abajo.y + 40]} w={42} h={40} label={abajo.label} color={CAL.p} />
        </>
      )}
      <Bloque p={f(s)} w={60} h={44} ang={ang} label={bloque} />
      <Bloque p={[c[0] + 18, y + 40]} w={42} h={40} label={cuelga} color={CAL.p} />
    </Lienzo>
  );
}

export const SesentaFig = () => <RampaPolea label="Bloque A en un plano de 60 grados unido por una polea al bloque B, que cuelga" o={[130, 290]} L={230} ang={60} s={120} bloque="A" cuelga="B" angulo="60°" ext={24} y={150} />;
export const RangoFig = () => <RampaPolea label="Bloque M en un plano de 37 grados unido por una polea a un contrapeso m" o={[60, 285]} L={300} ang={37} s={165} bloque="M" cuelga="m" angulo="37°" y={170} />;
export const TresBloquesFig = () => <RampaPolea label="Bloque B en un plano de 30 grados, con A colgado del extremo inferior y C del superior" o={[120, 210]} L={270} ang={30} s={150} bloque="B" cuelga="C" angulo="30°" y={160} abajo={{ label: "A", y: 240 }} />;

/** Dos bloques en la misma rampa, unidos por una cuerda que da la vuelta en la polea de arriba. */
function MismaRampa({ label, abajo, arriba }: { label: string; abajo: string; arriba: string }) {
  const f = enRampa([40, 285], 30);
  const [L, R] = [400, 13];
  const [t1, t2] = [f(L + 20, 38), f(L + 20, 12)];
  const c = f(L + 20, 25);
  return (
    <Lienzo label={label}>
      <Rampa o={[40, 285]} L={L} ang={30} label="30°" />
      <Linea a={f(L)} b={c} color={CAL.ink} dashed={false} width={3} />
      <Cuerda d={`M${xy(f(140, 38))} L${xy(t1)} A${R},${R} 0 0 1 ${xy(t2)} L${xy(f(290, 12))}`} />
      <Polea x={c[0]} y={c[1]} r={12} />
      <Bloque p={f(140)} w={66} h={54} ang={30} label={abajo} />
      <Bloque p={f(280)} w={48} h={27} ang={30} label={arriba} color={CAL.p} />
    </Lienzo>
  );
}

export const Inminente30Fig = () => <MismaRampa label="Dos bloques en un plano de 30 grados unidos por una cuerda y una polea en lo alto" abajo="M" arriba="m" />;
export const DosMFig = () => <MismaRampa label="Bloques de masas 2m y m en un plano de 30 grados unidos por una cuerda y una polea" abajo="2m" arriba="m" />;

/** Mesa con polea en el borde; con `muelle`, el bloque está unido además a la pared. */
function Mesa({ label, mesa, cuelga, muelle = false }: { label: string; mesa: string; cuelga: string; muelle?: boolean }) {
  const x = muelle ? 236 : 170;
  return (
    <Lienzo label={label}>
      <rect x={60} y={150} width={280} height={136} fill="#e2e8f0" stroke={CAL.axis} strokeWidth={1.8} />
      <Linea a={[340, 150]} b={[360, 144]} color={CAL.ink} dashed={false} width={3} />
      {muelle && <Superficie x1={60} y1={70} x2={60} y2={150} />}
      {muelle && <Muelle a={[60, 126]} b={[x - 34, 126]} />}
      <Cuerda d={`M${x},126 H360 A18,18 0 0 1 378,144 V216`} />
      <Polea x={360} y={144} r={17} />
      <Bloque p={[x, 150]} w={68} h={48} label={mesa} />
      <Bloque p={[378, 262]} w={56} h={46} label={cuelga} color={CAL.p} />
    </Lienzo>
  );
}

export const Mesa42Fig = () => <Mesa label="Bloque de 4 kg en una mesa unido por una polea a otro de 2 kg que cuelga" mesa="4 kg" cuelga="2 kg" />;
export const ResorteFig = () => <Mesa label="Bloque A unido a un resorte y, por una polea, al bloque B que cuelga" mesa="A" cuelga="B" muelle />;

export function DoblePlanoFig() {
  const [o1, o2, v]: [Pt, Pt, Pt] = [[36, 275], [429.7, 275], [331.3, 104.5]];
  const [f, g] = [enRampa(o1, 30), enRampa(o2, 60, -1)];
  const c: Pt = [v[0] + 6 * 0.366, v[1] - 6 * 1.366];
  const [t1, t2]: [Pt, Pt] = [[c[0] - 8, c[1] - 13.86], [c[0] + 13.86, c[1] - 8]];
  return (
    <Lienzo label="Dos planos de 30 y 60 grados con un bloque en cada uno, unidos por una polea en el vértice">
      <Rampa o={o1} L={341} ang={30} label="30°" />
      <Rampa o={o2} L={196.9} ang={60} dir={-1} label="60°" />
      <Cuerda d={`M${xy(f(180, 22))} L${xy(t1)} A16,16 0 0 1 ${xy(t2)} L${xy(g(100, 22))}`} />
      <Polea x={c[0]} y={c[1]} r={15} />
      <Bloque p={f(180)} w={60} h={44} ang={30} label="m₁" />
      <Bloque p={g(100)} w={60} h={44} ang={60} dir={-1} label="m₂" color={CAL.p} />
    </Lienzo>
  );
}

export function TresMasasFig() {
  return (
    <Lienzo label="A la izquierda de la polea cuelgan m y M; a la derecha, M apoyado en el suelo">
      <Superficie x1={170} y1={16} x2={310} y2={16} lado={-1} />
      <Linea a={[240, 16]} b={[240, 58]} color={CAL.ink} dashed={false} width={2} />
      <Superficie x1={90} y1={288} x2={390} y2={288} />
      <Cuerda d="M202,190 V58 A38,38 0 0 1 278,58 V250" />
      <Polea x={240} y={58} r={36} />
      <Bloque p={[202, 150]} w={40} h={30} label="m" color={CAL.p} />
      <Bloque p={[202, 216]} w={56} h={42} label="M" />
      <Bloque p={[278, 288]} w={56} h={42} label="M" />
      <Linea a={[134, 216]} b={[174, 216]} />
      <Cota x={142} y1={216} y2={288} label="h" />
    </Lienzo>
  );
}

// ── Bloques apilados y cuñas ──────────────────────────────────────────────

function Apilados({ label, abajo, arriba, tira, F = "F" }: { label: string; abajo: string; arriba: string; tira: "abajo" | "arriba"; F?: string }) {
  return (
    <Lienzo label={label}>
      <Superficie x1={30} y1={256} x2={450} y2={256} />
      <Bloque p={[200, 256]} w={200} h={76} label={abajo} />
      <Bloque p={[200, 180]} w={104} h={56} label={arriba} color={CAL.p} />
      <Fuerza p={tira === "abajo" ? [300, 218] : [252, 152]} v={[84, 0]} color={FZ.T} label={F} off={[12, 6]} anchor="start" />
    </Lienzo>
  );
}

export const JuntosFig = () => <Apilados label="Bloque de 1 kg sobre otro de 4 kg, del que se tira con 10 N" abajo="4 kg" arriba="1 kg" tira="abajo" F="10 N" />;
export const CeroFig = () => <Apilados label="Bloque de 2 kg sobre otro de 3 kg, del que se tira" abajo="3 kg" arriba="2 kg" tira="abajo" />;
export const FuerzaArribaFig = () => <Apilados label="Bloque de 3 kg, del que se tira con 20 N, sobre otro de 5 kg" abajo="5 kg" arriba="3 kg" tira="arriba" F="20 N" />;
export const ResbalaFig = () => <Apilados label="Bloque de 2 kg, del que se tira con 75 N, sobre otro de 8 kg" abajo="8 kg" arriba="2 kg" tira="arriba" F="75 N" />;

export function ParedPoleaFig() {
  return (
    <Lienzo label="Dos bloques apilados unidos por una cuerda que pasa por una polea fija en la pared; se tira del de abajo">
      <Superficie x1={50} y1={60} x2={50} y2={262} />
      <Superficie x1={50} y1={262} x2={450} y2={262} />
      <Linea a={[50, 197]} b={[106, 197]} color={CAL.ink} dashed={false} width={3} />
      <Cuerda d="M230,164 H106 A33,33 0 0 0 106,230 H200" />
      <Polea x={106} y={197} r={31} />
      <Bloque p={[272, 262]} w={156} h={68} label="M" />
      <Bloque p={[272, 194]} w={96} h={56} label="m" color={CAL.p} />
      <Fuerza p={[350, 230]} v={[74, 0]} color={FZ.T} label="F" off={[16, 6]} />
    </Lienzo>
  );
}

export function QuinceFig() {
  const f = enRampa([30, 285], 15);
  return (
    <Lienzo label="Un bloque atado a lo alto de un plano de 15 grados sobre otro que puede bajar">
      <Rampa o={[30, 285]} L={430} ang={15} label="15°" />
      <line x1={q(f(400)[0])} y1={q(f(400)[1])} x2={q(f(400, 96)[0])} y2={q(f(400, 96)[1])} stroke={CAL.ink} strokeWidth={5} />
      <Cuerda d={`M${xy(f(230, 74))} L${xy(f(400, 74))}`} />
      <Bloque p={f(220)} w={150} h={50} ang={15} label="2m" />
      <Bloque p={f(220, 50)} w={80} h={48} ang={15} label="m" color={CAL.p} />
    </Lienzo>
  );
}

export function ApiladosPlanoFig() {
  const f = enRampa([40, 290], 32);
  const [L, R] = [370, 25];
  const c = f(L + 28, 50);
  return (
    <Lienzo label="Bloque A sobre otro B en un plano inclinado, unidos por una cuerda que pasa por una polea en lo alto">
      <Rampa o={[40, 290]} L={L} ang={32} label="α" />
      <Linea a={f(L)} b={c} color={CAL.ink} dashed={false} width={3} />
      <Cuerda d={`M${xy(f(200, 75))} L${xy(f(L + 28, 75))} A${R},${R} 0 0 1 ${xy(f(L + 28, 25))} L${xy(f(230, 25))}`} />
      <Polea x={c[0]} y={c[1]} r={24} />
      <Bloque p={f(200)} w={124} h={52} ang={32} label="B" />
      <Bloque p={f(200, 52)} w={70} h={44} ang={32} label="A" color={CAL.p} />
    </Lienzo>
  );
}

export function CunaCilindroFig() {
  return (
    <Lienzo label="Cilindro apoyado en una pared vertical y en la cara inclinada de una cuña que se empuja hacia la pared">
      <Superficie x1={90} y1={60} x2={90} y2={272} />
      <Superficie x1={90} y1={272} x2={450} y2={272} />
      <Rampa o={[110, 272]} L={265} ang={30} label="α" />
      <circle cx={140} cy={196.9} r={50} fill="#dbeafe" stroke={CAL.f} strokeWidth={1.8} />
      <T x={140} y={203} size={19} bold>m</T>
      <Fuerza p={[424, 226]} v={[-82, 0]} color={FZ.T} label="F" off={[96, 6]} />
    </Lienzo>
  );
}

export function CunaBloqueFig() {
  return (
    <Lienzo label="Cuña empujada en horizontal bajo un bloque apoyado en una pared">
      <Superficie x1={60} y1={262} x2={380} y2={262} />
      <Superficie x1={350} y1={40} x2={350} y2={262} lado={-1} />
      <polygon points="130,262 130,196 350,262" fill="#fde68a" stroke={CAL.ink} strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points="200,217 349,261 349,96 200,96" fill="#dbeafe" stroke={CAL.f} strokeWidth={1.8} strokeLinejoin="round" />
      <T x={276} y={172} size={20} bold>P</T>
      <Fuerza p={[50, 232]} v={[78, 0]} color={FZ.T} label="F" off={[-44, -12]} />
    </Lienzo>
  );
}

// ── Dinámica circular ─────────────────────────────────────────────────────

export function SemicircularFig() {
  const [cx, cy, R] = [230, 164, 112];
  const a = 0.95;
  const p: Pt = [cx + R * Math.sin(a), cy - R * Math.cos(a)];
  const rayas = Array.from({ length: 25 }, (_, i) => {
    const t = ((i + 0.5) * Math.PI) / 25;
    const [s, c] = [Math.sin(t), Math.cos(t)];
    return `M${q(cx + (R + 8) * s)},${q(cy - (R + 8) * c)} L${q(cx + (R + 18) * s)},${q(cy - (R + 18) * c)}`;
  }).join(" ");
  return (
    <Lienzo label="Vista desde arriba: la partícula entra tangente a una pared semicircular">
      <path d={rayas} stroke={CAL.axis} strokeWidth={1} opacity={0.6} />
      <path d={`M${cx},${cy - R - 8} A${R + 8},${R + 8} 0 0 1 ${cx},${cy + R + 8}`} fill="none" stroke={CAL.axis} strokeWidth={2.4} />
      <Linea a={[cx, cy]} b={[cx, cy - R]} />
      <Linea a={[cx, cy]} b={p} />
      <path d={`M${cx},${cy - 34} A34,34 0 0 1 ${q(cx + 34 * Math.sin(a))},${q(cy - 34 * Math.cos(a))}`} fill="none" stroke={CAL.axis} strokeWidth={1.4} />
      <T x={cx + 24} y={cy - 44} size={18} bold>θ</T>
      <T x={cx + 62} y={cy - 18} size={18} bold color={CAL.muted}>R</T>
      <Fuerza p={[cx, cy - R]} v={[70, 0]} color={FZ.T} />
      <T x={cx - 14} y={cy - R + 6} size={18} bold color={FZ.T} anchor="end">v₀</T>
      <PuntoPx p={[cx, cy - R]} r={7} />
      <PuntoPx p={p} r={7} color={CAL.p} />
      <PuntoPx p={[cx, cy]} r={3} color={CAL.muted} />
    </Lienzo>
  );
}

export function ConicoFig() {
  const [ox, oy, L, a] = [220, 36, 196, 0.72];
  const b: Pt = [ox + L * Math.sin(a), oy + L * Math.cos(a)];
  const R = b[0] - ox;
  return (
    <Lienzo label="Péndulo cónico: la bola describe un círculo horizontal y la cuerda forma un ángulo θ con la vertical">
      <Superficie x1={160} y1={oy} x2={280} y2={oy} lado={-1} />
      <ellipse cx={ox} cy={q(b[1])} rx={q(R)} ry={24} fill="none" stroke={CAL.muted} strokeWidth={1.4} strokeDasharray="5 4" />
      <Linea a={[ox, oy]} b={[ox, b[1]]} />
      <Linea a={[ox, b[1]]} b={b} />
      <Cuerda d={`M${ox},${oy} L${xy(b)}`} />
      <T x={ox + 20} y={oy + 66} size={18} bold>θ</T>
      <T x={ox + R / 2 + 26} y={oy + 66} size={18} bold color={CAL.muted}>L</T>
      <T x={ox + R / 2} y={b[1] + 17} size={18} bold color={CAL.muted}>R</T>
      <Fuerza p={b} v={[-Math.sin(a) * 84, -Math.cos(a) * 84]} color={FZ.T} />
      <T x={b[0] - 14} y={b[1] - 56} size={18} bold color={FZ.T} anchor="start">T</T>
      <Fuerza p={b} v={[0, 64]} color={FZ.P} label="mg" off={[28, 0]} />
      <circle cx={q(b[0])} cy={q(b[1])} r={11} fill="#dbeafe" stroke={CAL.f} strokeWidth={1.8} />
    </Lienzo>
  );
}

// ── Muelles y momento angular ─────────────────────────────────────────────

export function GuiaFig() {
  const [cx, cy, R] = [240, 60, 196];
  const p = (t: number, r = R): Pt => [cx + r * Math.sin(t), cy + r * Math.cos(t)];
  const a = 0.42;
  return (
    <Lienzo label="Bola en una guía circular de radio R, separada un ángulo θ del punto más bajo">
      <path d={`M${xy(p(-0.95, R + 11))} A${R + 11},${R + 11} 0 0 0 ${xy(p(0.95, R + 11))}`} fill="none" stroke={CAL.axis} strokeWidth={3} />
      <Linea a={[cx, cy]} b={p(0)} />
      <Linea a={[cx, cy]} b={p(a)} />
      <path d={`M${cx},${cy + 60} A60,60 0 0 0 ${xy(p(a, 60))}`} fill="none" stroke={CAL.axis} strokeWidth={1.4} />
      <T x={p(a / 2, 82)[0]} y={p(a / 2, 82)[1] + 4} size={18} bold>θ</T>
      <T x={p(a, 110)[0] + 16} y={p(a, 110)[1]} size={18} bold color={CAL.muted}>R</T>
      <PuntoPx p={[cx, cy]} r={3} color={CAL.muted} />
      <circle cx={q(p(a)[0])} cy={q(p(a)[1])} r={11} fill="#dbeafe" stroke={CAL.f} strokeWidth={1.8} />
      <Fuerza p={p(a)} v={[-Math.cos(a) * 62, Math.sin(a) * 62]} color={FZ.a} />
      <T x={p(a)[0] - 50} y={p(a)[1] - 6} size={18} bold color={FZ.a}>a_t</T>
    </Lienzo>
  );
}

export function TirachinasFig() {
  return (
    <Lienzo label="Dos muelles fijos a dos paredes separadas 1 metro sostienen una piedra; cada uno forma 30 grados con la vertical">
      <Superficie x1={120} y1={36} x2={120} y2={280} />
      <Superficie x1={360} y1={36} x2={360} y2={280} lado={-1} />
      <Linea a={[120, 60]} b={[360, 60]} />
      <Linea a={[240, 60]} b={[240, 258]} />
      <Muelle a={[120, 60]} b={[238, 264]} vueltas={13} color={CAL.f} />
      <Muelle a={[360, 60]} b={[242, 264]} vueltas={13} color={CAL.f} />
      <circle cx={240} cy={268} r={14} fill="#cbd5e1" stroke={CAL.ink} strokeWidth={1.8} />
      <T x={221} y={172} size={16} bold>30°</T>
      <T x={261} y={172} size={16} bold>30°</T>
      <T x={180} y={48} size={17} bold color={CAL.muted}>0,5 m</T>
      <T x={300} y={48} size={17} bold color={CAL.muted}>0,5 m</T>
      <T x={266} y={290} size={17} bold anchor="start">0,1 kg</T>
    </Lienzo>
  );
}
