"use client";

import { type ReactNode } from "react";
import { angDe, dist, enCirculo, type Pt } from "./geometry";
import { BenchDefs, Compas, Desk, poseCompas } from "./instruments";
import { AMBAR, AZUL, Arco, BenchShell, usePaso, INK, SVG_CLASS, VERDE, type BenchBlock, type BenchSceneName } from "./scenes";
import { ArcoAnim, MSHEET, MV, ReglaTrazando, lerp, useProgreso } from "./scenes-compas";
import { msPaso, montarLinea, type Acc } from "./linea-tiempo";
import { Seg, Txt } from "./scenes-proporcion";
import { ArcoPlano } from "./scenes-trazados";

const AUX = "#6b7480";

function Hoja({ scene, block, step, setStep, label, testId, children }: { scene: BenchSceneName; block: BenchBlock; step: number; setStep: (n: number) => void; label: string; testId: string; children: ReactNode }) {
  return (
    <BenchShell scene={scene} notes={block.notes} step={step} setStep={setStep} label={label}>
      <svg viewBox={`0 0 ${MV.w} ${MV.h}`} className={SVG_CLASS} role="group" aria-label={label} data-testid={testId}>
        <BenchDefs />
        <Desk w={MV.w} h={MV.h} sheet={MSHEET} />
        {children}
      </svg>
    </BenchShell>
  );
}

const Marca = ({ p, color = INK, r = 3 }: { p: Pt; color?: string; r?: number }) => <circle cx={p[0]} cy={p[1]} r={r} fill={color} />;
const Titulo = ({ children, sub }: { children: string; sub?: string }) => (
  <>
    <Txt p={[24, 34]} color={VERDE} size={15}>{children}</Txt>
    {sub ? <Txt p={[24, 56]} color={INK} size={13}>{sub}</Txt> : null}
  </>
);
const Rayo = ({ v, a, len = 220, color = INK, w = 1.8 }: { v: Pt; a: number; len?: number; color?: string; w?: number }) => <Seg a={v} b={enCirculo(v, len, a)} color={color} w={w} />;
/** Arco de ángulo entre las direcciones `a1` y `a2` (grados, eje Y hacia arriba) con su texto. */
const AngArco = ({ v, a1, a2, r, color, text, dr = 14 }: { v: Pt; a1: number; a2: number; r: number; color: string; text: string; dr?: number }) => <Arco v={v} a1={-a1} a2={-a2} r={r} color={color} text={text} dr={dr} textSize={13} />;

/* ───────────── Tipos de ángulos y relaciones ───────────── */

export function AngulosTipos({ block }: { block: BenchBlock }) {
  const [step, setStep] = usePaso();
  const V: Pt = [190, 290];
  const nodos: ReactNode[] = [];
  const base = <Seg a={[40, V[1]]} b={[580, V[1]]} w={1.2} color={AUX} />;
  const titulos = ["Ángulo: vértice y lados", "Ángulo recto", "Ángulo agudo", "Ángulo obtuso", "Ángulo llano", "Ángulos complementarios", "Ángulos suplementarios", "Ángulos consecutivos", "Ángulos opuestos por el vértice", "Ángulos adyacentes", "Sentido positivo y negativo", "Ángulos iguales"];
  switch (step) {
    case 0:
      nodos.push(<Rayo key="a" v={V} a={0} len={300} />, <Rayo key="b" v={V} a={38} len={300} />, <Marca key="v" p={V} />, <Txt key="tv" p={[V[0] - 20, V[1] + 20]}>V</Txt>, <Txt key="ta" p={[V[0] + 280, V[1] + 18]}>a</Txt>, <Txt key="tb" p={[V[0] + 238, V[1] - 160]}>b</Txt>);
      nodos.push(<AngArco key="g" v={V} a1={0} a2={38} r={60} color={AMBAR} text="A" />);
      nodos.push(<Txt key="n" p={[24, 58]} color={AZUL} size={13}>1° = 60′ ; 1′ = 60″ (sistema sexagesimal)</Txt>);
      break;
    case 1:
      nodos.push(<Rayo key="a" v={V} a={0} len={300} />, <Rayo key="b" v={V} a={90} len={230} />, <path key="r" d={`M${V[0] + 16} ${V[1]} v-16 h-16`} fill="none" stroke={AMBAR} strokeWidth="1.6" />, <Marca key="v" p={V} />);
      nodos.push(<Txt key="n" p={[V[0] + 30, V[1] - 20]} color={AMBAR} size={15}>90°</Txt>);
      break;
    case 2:
      nodos.push(<Rayo key="a" v={V} a={0} len={300} />, <Rayo key="b" v={V} a={55} len={260} />, <Marca key="v" p={V} />, <AngArco key="g" v={V} a1={0} a2={55} r={70} color={AMBAR} text="< 90°" />);
      break;
    case 3:
      nodos.push(<Rayo key="a" v={V} a={0} len={300} />, <Rayo key="b" v={V} a={125} len={250} />, <Marca key="v" p={V} />, <AngArco key="g" v={V} a1={0} a2={125} r={70} color={AMBAR} text="> 90°" />);
      break;
    case 4: {
      const C: Pt = [310, 215];
      nodos.push(<Seg key="a" a={[C[0] - 200, C[1]]} b={[C[0] + 200, C[1]]} w={1.8} />, <Marca key="v" p={C} />, <Marca key="o1" p={[C[0] - 200, C[1]]} />, <Marca key="o2" p={[C[0] + 200, C[1]]} />, <Txt key="ta" p={[C[0] - 210, C[1] + 22]}>A</Txt>, <Txt key="to" p={[C[0] - 4, C[1] + 22]}>O</Txt>, <Txt key="tb" p={[C[0] + 200, C[1] + 22]}>B</Txt>);
      nodos.push(<ArcoPlano key="g" c={C} r={80} a1={0} a2={180} color={AMBAR} grosor={2.4} />, <Txt key="tg" p={[C[0] - 24, C[1] - 96]} color={AMBAR} size={15}>180°</Txt>);
      break;
    }
    case 5:
      nodos.push(base, <Rayo key="a" v={V} a={0} len={300} />, <Rayo key="b" v={V} a={90} len={230} />, <Rayo key="c" v={V} a={35} len={260} color={VERDE} />, <Marca key="v" p={V} />);
      nodos.push(<AngArco key="g1" v={V} a1={0} a2={35} r={80} color={AMBAR} text="A" />, <AngArco key="g2" v={V} a1={35} a2={90} r={60} color={AZUL} text="B" />, <Txt key="n" p={[24, 58]} color={AZUL} size={13}>A + B = 90°</Txt>);
      break;
    case 6:
      nodos.push(<Seg key="a" a={[V[0] - 140, V[1]]} b={[V[0] + 300, V[1]]} w={1.8} />, <Rayo key="c" v={V} a={55} len={240} color={VERDE} />, <Marca key="v" p={V} />);
      nodos.push(<AngArco key="g1" v={V} a1={0} a2={55} r={80} color={AMBAR} text="A" />, <AngArco key="g2" v={V} a1={55} a2={180} r={55} color={AZUL} text="B" dr={16} />, <Txt key="n" p={[24, 58]} color={AZUL} size={13}>A + B = 180°</Txt>);
      break;
    case 7:
      nodos.push(<Rayo key="a" v={V} a={0} len={300} />, <Rayo key="c" v={V} a={30} len={260} color={VERDE} />, <Rayo key="b" v={V} a={75} len={240} />, <Marca key="v" p={V} />);
      nodos.push(<AngArco key="g1" v={V} a1={0} a2={30} r={85} color={AMBAR} text="α" />, <AngArco key="g2" v={V} a1={30} a2={75} r={65} color={AZUL} text="β" />, <Txt key="n" p={[24, 58]} color={AZUL} size={13}>comparten el vértice y un lado</Txt>);
      break;
    case 8: {
      const c: Pt = [310, 195];
      nodos.push(<Seg key="a" a={enCirculo(c, 200, 25)} b={enCirculo(c, 200, 205)} />, <Seg key="b" a={enCirculo(c, 200, 140)} b={enCirculo(c, 200, 320)} />, <Marca key="v" p={c} />, <Txt key="tv" p={[c[0] + 6, c[1] + 18]}>V</Txt>);
      nodos.push(<AngArco key="g1" v={c} a1={25} a2={140} r={55} color={AMBAR} text="α" />, <AngArco key="g2" v={c} a1={205} a2={320} r={55} color={AMBAR} text="α" dr={16} />, <Txt key="n" p={[24, 58]} color={AZUL} size={13}>los opuestos por el vértice son iguales</Txt>);
      break;
    }
    case 9:
      nodos.push(<Seg key="a" a={[V[0] - 150, V[1]]} b={[V[0] + 300, V[1]]} w={1.8} />, <Rayo key="b" v={V} a={60} len={240} />, <Marca key="v" p={V} />, <Txt key="tc" p={[V[0] - 150, V[1] + 20]}>C</Txt>, <Txt key="to" p={[V[0] - 4, V[1] + 20]}>O</Txt>, <Txt key="ta" p={[V[0] + 290, V[1] + 20]}>A</Txt>, <Txt key="tbb" p={[V[0] + 120, V[1] - 215]}>B</Txt>);
      nodos.push(<AngArco key="g1" v={V} a1={0} a2={60} r={80} color={AMBAR} text="α" />, <AngArco key="g2" v={V} a1={60} a2={180} r={55} color={AZUL} text="β" dr={16} />, <Txt key="n" p={[24, 58]} color={AZUL} size={13}>α y β son adyacentes: suman 180°</Txt>);
      break;
    case 10: {
      const W: Pt = [170, 200];
      nodos.push(<Rayo key="a" v={W} a={0} len={330} />, <Rayo key="b" v={W} a={45} len={230} />, <Rayo key="c" v={W} a={-45} len={230} />, <Marca key="v" p={W} />);
      nodos.push(<AngArco key="g1" v={W} a1={0} a2={45} r={90} color={VERDE} text="+" />, <AngArco key="g2" v={W} a1={-45} a2={0} r={90} color={AMBAR} text="−" />, <Txt key="n" p={[24, 58]} color={AZUL} size={13}>positivo: contrario a las agujas del reloj</Txt>);
      break;
    }
    default: {
      const O: Pt = [140, 230];
      const M: Pt = [160, 340];
      nodos.push(<Rayo key="a" v={O} a={0} len={200} />, <Rayo key="b" v={O} a={52} len={190} />, <Marca key="o" p={O} />, <AngArco key="g1" v={O} a1={0} a2={52} r={55} color={AMBAR} text="α" />);
      nodos.push(<Rayo key="a2" v={[M[0] + 250, M[1] - 70]} a={0} len={200} />, <Rayo key="b2" v={[M[0] + 250, M[1] - 70]} a={52} len={190} />, <AngArco key="g2" v={[M[0] + 250, M[1] - 70]} a1={0} a2={52} r={55} color={AMBAR} text="α" />, <Txt key="n" p={[24, 58]} color={AZUL} size={13}>dos ángulos iguales miden lo mismo</Txt>);
    }
  }
  return (
    <Hoja scene="angulos-tipos" block={block} step={step} setStep={setStep} label="Hoja con los tipos de ángulos y sus relaciones" testId="bench-angulos-tipos">
      {nodos}
      <Titulo>{titulos[step]}</Titulo>
    </Hoja>
  );
}

/* ───────────── Ángulos en polígonos y circunferencias ───────────── */

/** Punto donde el rayo que sale de `P` con la dirección `ang` (° con Y hacia arriba) corta a la circunferencia (`lejos`: el segundo corte). */
function corteRayo(O: Pt, R: number, P: Pt, ang: number, lejos: boolean): Pt {
  const rad = (ang * Math.PI) / 180;
  const d: Pt = [Math.cos(rad), -Math.sin(rad)];
  const f: Pt = [P[0] - O[0], P[1] - O[1]];
  const b = f[0] * d[0] + f[1] * d[1];
  const c = f[0] * f[0] + f[1] * f[1] - R * R;
  const q = Math.sqrt(Math.max(0, b * b - c));
  const t = lejos ? -b + q : -b - q;
  return [P[0] + d[0] * t, P[1] + d[1] * t];
}

const norm360 = (a: number) => ((a % 360) + 360) % 360;

/** Arco de la circunferencia que se destaca (la porción interceptada por el ángulo), con su letra. */
function ArcoDestacado({ O, R, a1, a2, color, letra }: { O: Pt; R: number; a1: number; a2: number; color: string; letra: string }) {
  const lo = Math.min(a1, a2);
  const hi = Math.max(a1, a2);
  const medio = enCirculo(O, R + 20, (lo + hi) / 2);
  return (
    <g>
      <ArcoPlano c={O} r={R} a1={lo} a2={hi} color={color} grosor={4.5} />
      <Txt p={[medio[0] - 5, medio[1] + 5]} color={color} size={16}>{letra}</Txt>
    </g>
  );
}

/** Arco corto entre dos puntos de la circunferencia (ángulos medidos desde O); `lejos` lo toma por el lado de 180°. */
function entre(O: Pt, p: Pt, q: Pt, lejos: boolean): [number, number] {
  const a = lejos ? norm360(angDe(O, p)) : angDe(O, p);
  const b = lejos ? norm360(angDe(O, q)) : angDe(O, q);
  return [Math.min(a, b), Math.max(a, b)];
}

export function AngulosCircunferencia({ block }: { block: BenchBlock }) {
  const [step, setStep] = usePaso();
  const O: Pt = [310, 205];
  const R = 120;
  const nodos: ReactNode[] = [];
  const titulos = ["Cóncavo y convexo", "Ángulos interiores y exteriores de un polígono", "Ángulo central", "Ángulo inscrito", "Ángulo semiinscrito", "Ángulo interior a la circunferencia", "Ángulo exterior: dos secantes", "Ángulo exterior: tangente y secante", "Ángulo exterior: dos tangentes"];
  const circ = <circle key="c" cx={O[0]} cy={O[1]} r={R} fill="none" stroke={INK} strokeWidth="1.5" />;
  const formula = (t: string) => <Txt key="f" p={[24, 78]} color={AZUL} size={15}>{t}</Txt>;
  if (step === 0) {
    const conv: Pt[] = [[90, 300], [200, 120], [330, 100], [270, 300]];
    const conc: Pt[] = [[380, 300], [400, 120], [470, 200], [540, 120], [560, 300]];
    const path = (p: Pt[]) => `M${p.map((q) => q.join(" ")).join(" L")} Z`;
    nodos.push(<path key="a" d={path(conv)} fill="rgba(31,120,180,0.10)" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />, <path key="b" d={path(conc)} fill="rgba(31,157,85,0.10)" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />);
    nodos.push(<Txt key="ta" p={[130, 330]} color={AZUL} size={14}>B: convexo</Txt>, <Txt key="tb" p={[420, 330]} color={VERDE} size={14}>A: cóncavo</Txt>);
    nodos.push(<Arco key="ang" v={conc[2]} a1={-150} a2={-30} r={20} color={AMBAR} text="> 180°" textSize={12} dr={14} />);
  } else if (step === 1) {
    // triángulo con sus ángulos interiores y los dos exteriores adyacentes de un vértice
    const Lv: Pt = [110, 300];
    const Rv: Pt = [500, 300];
    const T: Pt = [330, 120];
    nodos.push(<path key="p" d={`M${Lv.join(" ")} L${T.join(" ")} L${Rv.join(" ")} Z`} fill="rgba(31,157,85,0.10)" stroke={VERDE} strokeWidth="2" strokeLinejoin="round" />);
    const dL = angDe(T, Lv);
    const dR = angDe(T, Rv);
    nodos.push(<Seg key="e1" a={T} b={enCirculo(T, 110, dL + 180)} color={AUX} w={1.5} dash="6 4" />, <Seg key="e2" a={T} b={enCirculo(T, 110, dR + 180)} color={AUX} w={1.5} dash="6 4" />);
    nodos.push(<ArcoPlano key="ia" c={T} r={34} a1={dL} a2={dR} color={AZUL} grosor={2.4} />, <Txt key="iat" p={[T[0] - 4, T[1] + 62]} color={AZUL} size={14}>α</Txt>, <AngArco key="ig" v={Lv} a1={angDe(Lv, Rv)} a2={angDe(Lv, T)} r={40} color={AZUL} text="γ" dr={14} />, <AngArco key="ib" v={Rv} a1={angDe(Rv, T)} a2={angDe(Rv, Lv)} r={40} color={AZUL} text="β" dr={14} />);
    const ex = (key: string, a1: number, a2: number) => {
      const m = enCirculo(T, 76, (a1 + a2) / 2);
      nodos.push(<ArcoPlano key={key} c={T} r={52} a1={a1} a2={a2} color={AMBAR} grosor={2.4} />, <Txt key={`${key}t`} p={[m[0] - 30, m[1] + 4]} color={AMBAR} size={14}>180° − α</Txt>);
    };
    ex("x1", dR, dL + 180);
    ex("x2", dR + 180, dL + 360);
    nodos.push(<Txt key="ti" p={[200, 250]} color={AZUL} size={14}>ángulos interiores</Txt>, <Txt key="te" p={[24, 78]} color={AMBAR} size={14}>ángulos exteriores (adyacentes a α)</Txt>);
  } else if (step === 2) {
    const A = enCirculo(O, R, 160);
    const B = enCirculo(O, R, 40);
    nodos.push(circ, <Seg key="a" a={O} b={A} color={VERDE} w={2} />, <Seg key="b" a={O} b={B} color={VERDE} w={2} />, <Marca key="o" p={O} />, <Marca key="pa" p={A} />, <Marca key="pb" p={B} />);
    nodos.push(<ArcoDestacado key="ar" O={O} R={R} a1={40} a2={160} color={AMBAR} letra="β" />, <AngArco key="g" v={O} a1={40} a2={160} r={45} color={VERDE} text="α" dr={18} />, <Txt key="n" p={[24, 56]} size={13}>el vértice está en el centro de la circunferencia</Txt>, formula("α = β"));
  } else if (step === 3) {
    const V = enCirculo(O, R, 270);
    const A = enCirculo(O, R, 160);
    const B = enCirculo(O, R, 40);
    nodos.push(circ, <Seg key="a" a={V} b={A} color={VERDE} w={2} />, <Seg key="b" a={V} b={B} color={VERDE} w={2} />, <Marca key="v" p={V} />, <Marca key="pa" p={A} />, <Marca key="pb" p={B} />);
    nodos.push(<ArcoDestacado key="ar" O={O} R={R} a1={40} a2={160} color={AMBAR} letra="β" />, <AngArco key="g" v={V} a1={angDe(V, B)} a2={angDe(V, A)} r={40} color={VERDE} text="α" dr={18} />, <Txt key="n" p={[24, 56]} size={13}>el vértice está en la circunferencia y los lados la cortan</Txt>, formula("β = 2α"));
  } else if (step === 4) {
    const V = enCirculo(O, R, 270);
    const B = enCirculo(O, R, 40);
    nodos.push(circ, <Seg key="t" a={[V[0] - 180, V[1]]} b={[V[0] + 180, V[1]]} color={VERDE} w={2} />, <Seg key="b" a={V} b={B} color={VERDE} w={2} />, <Marca key="v" p={V} />, <Marca key="pb" p={B} />);
    nodos.push(<ArcoDestacado key="ar" O={O} R={R} a1={-90} a2={40} color={AMBAR} letra="β" />, <AngArco key="g" v={V} a1={0} a2={angDe(V, B)} r={50} color={VERDE} text="α" dr={20} />, <Txt key="n" p={[24, 56]} size={13}>un lado es tangente y el otro es una cuerda</Txt>, formula("α = β / 2"));
  } else if (step === 5) {
    // dos cuerdas que se cortan en un punto interior P
    const P: Pt = [300, 210];
    const d1 = 28;
    const d2 = 118;
    const E1 = corteRayo(O, R, P, d1, true);
    const E1b = corteRayo(O, R, P, d1 + 180, true);
    const E2 = corteRayo(O, R, P, d2, true);
    const E2b = corteRayo(O, R, P, d2 + 180, true);
    nodos.push(circ, <Seg key="a" a={E1b} b={E1} color={VERDE} w={2} />, <Seg key="b" a={E2b} b={E2} color={VERDE} w={2} />, <Marca key="p" p={P} />);
    const [b1, b2] = entre(O, E1, E2, false);
    const [t1, t2] = entre(O, E1b, E2b, false);
    nodos.push(<ArcoDestacado key="be" O={O} R={R} a1={b1} a2={b2} color={AMBAR} letra="β" />, <ArcoDestacado key="th" O={O} R={R} a1={t1} a2={t2} color={AZUL} letra="θ" />);
    nodos.push(<AngArco key="g" v={P} a1={d1} a2={d2} r={34} color={VERDE} text="α" dr={18} />, <Txt key="n" p={[24, 56]} size={13}>el vértice es un punto interior; los lados son cuerdas</Txt>, formula("α = (β + θ) / 2"));
  } else {
    // ángulo exterior: dos secantes (6), tangente y secante (7) o dos tangentes (8)
    const O2: Pt = [230, 205];
    const P: Pt = [520, 205];
    const dist0 = P[0] - O2[0];
    const fi = (Math.asin(R / dist0) * 180) / Math.PI;
    const largo = Math.sqrt(dist0 * dist0 - R * R);
    const tang = (sig: number): [Pt, number] => {
      const ang = 180 - sig * fi;
      return [enCirculo(P, largo, ang), ang];
    };
    let cercanos: Pt[] = [];
    let lejanos: Pt[] = [];
    let aA: number;
    let aB: number;
    let extremoA: Pt;
    let extremoB: Pt;
    if (step === 6) {
      aA = 165;
      aB = 196;
      const nA = corteRayo(O2, R, P, aA, false);
      const fA = corteRayo(O2, R, P, aA, true);
      const nB = corteRayo(O2, R, P, aB, false);
      const fB = corteRayo(O2, R, P, aB, true);
      cercanos = [nA, nB];
      lejanos = [fA, fB];
      extremoA = enCirculo(P, dist(P, fA) + 24, aA);
      extremoB = enCirculo(P, dist(P, fB) + 24, aB);
    } else if (step === 7) {
      const [T, angT] = tang(1);
      aA = angT;
      aB = 196;
      const nB = corteRayo(O2, R, P, aB, false);
      const fB = corteRayo(O2, R, P, aB, true);
      cercanos = [T, nB];
      lejanos = [T, fB];
      extremoA = enCirculo(P, largo + 40, aA);
      extremoB = enCirculo(P, dist(P, fB) + 24, aB);
      nodos.push(<Marca key="tt" p={T} color={VERDE} r={4} />, <Txt key="ttl" p={[T[0] - 6, T[1] - 12]} color={VERDE}>T</Txt>);
    } else {
      const [T, angT] = tang(1);
      const [S, angS] = tang(-1);
      aA = angT;
      aB = angS;
      cercanos = [T, S];
      lejanos = [T, S];
      extremoA = enCirculo(P, largo + 40, aA);
      extremoB = enCirculo(P, largo + 40, aB);
      nodos.push(<Marca key="tt" p={T} color={VERDE} r={4} />, <Txt key="ttl" p={[T[0] - 6, T[1] - 12]} color={VERDE}>T</Txt>, <Marca key="ss" p={S} color={VERDE} r={4} />, <Txt key="ssl" p={[S[0] - 6, S[1] + 22]} color={VERDE}>S</Txt>);
    }
    nodos.push(<circle key="c" cx={O2[0]} cy={O2[1]} r={R} fill="none" stroke={INK} strokeWidth="1.5" />, <Seg key="a" a={P} b={extremoA} color={VERDE} w={2} />, <Seg key="b" a={P} b={extremoB} color={VERDE} w={2} />, <Marca key="p" p={P} />);
    const [n1, n2] = entre(O2, cercanos[0], cercanos[1], false);
    const [f1, f2] = entre(O2, lejanos[0], lejanos[1], true);
    nodos.push(<ArcoDestacado key="th" O={O2} R={R} a1={n1} a2={n2} color={AZUL} letra="θ" />, <ArcoDestacado key="be" O={O2} R={R} a1={f1} a2={f2} color={AMBAR} letra="β" />);
    nodos.push(<AngArco key="g" v={P} a1={aA} a2={aB} r={60} color={VERDE} text="α" dr={20} />);
    nodos.push(<Txt key="n" p={[24, 56]} size={13}>{step === 6 ? "el vértice es exterior y los dos lados son secantes" : step === 7 ? "el vértice es exterior; un lado es tangente y el otro secante" : "el vértice es exterior y los dos lados son tangentes"}</Txt>, formula("α = (β − θ) / 2"));
  }
  return (
    <Hoja scene="angulos-circunferencia" block={block} step={step} setStep={setStep} label="Hoja con ángulos en polígonos y en la circunferencia" testId="bench-angulos-circ">
      {nodos}
      <Titulo>{titulos[step]}</Titulo>
    </Hoja>
  );
}

/* ───────────── Construcciones con compás animadas (suma, diferencia, bisectriz, división y construcción de ángulos) ───────────── */

const rd = (g: number) => (g * Math.PI) / 180;

/** Bisectriz del ángulo de lados `a1` y `a2` (°) con vértice `V`: arcos de igual radio desde los cortes P y Q con el arco de radio `rr`. */
function bisecar(paso: number, V: Pt, a1: number, a2: number, rr: number, color: string, o: { len: number; hastaArcos?: number; hastaRayo?: number; rapido?: boolean }): Acc[] {
  const am = (a1 + a2) / 2;
  const mitad = Math.abs(a2 - a1) / 2;
  const half = rr * Math.sin(rd(mitad));
  const rb = Math.max(half * 1.35, half + 14);
  const d = rr * Math.cos(rd(mitad)) + Math.sqrt(rb * rb - half * half);
  const P = enCirculo(V, rr, a1);
  const Q = enCirculo(V, rr, a2);
  const T = enCirculo(V, d, am);
  const aP = angDe(P, T);
  const aQ = angDe(Q, T);
  const h = o.hastaArcos ?? paso;
  const rapido = o.rapido;
  return [
    { k: "ir", paso, rapido, n: P, m: enCirculo(P, rb, aP - 16) },
    { k: "arco", paso, rapido, hasta: h, c: P, r: rb, a1: aP - 16, a2: aP + 16 },
    { k: "ir", paso, rapido, n: Q, m: enCirculo(Q, rb, aQ + 16) },
    { k: "arco", paso, rapido, hasta: h, c: Q, r: rb, a1: aQ + 16, a2: aQ - 16 },
    { k: "marca", paso, rapido, hasta: h, p: T, color },
    { k: "rayo", paso, rapido, hasta: o.hastaRayo, v: V, a: am, len: o.len, color },
  ];
}

/** Un ángulo dado: sus dos lados y su nombre (sin arcos de construcción). */
function AnguloDato({ v, ang, r, color, nombre }: { v: Pt; ang: number; r: number; color: string; nombre: string }) {
  return (
    <g>
      <Rayo v={v} a={0} len={240} />
      <Rayo v={v} a={ang} len={230} />
      <Marca p={v} />
      <AngArco v={v} a1={0} a2={ang} r={r * 0.4} color={color} text={nombre} />
    </g>
  );
}

function useLinea(step: number, accs: Acc[], msPorPeso = 1000) {
  const p = useProgreso(step, msPaso(accs, step, msPorPeso));
  return montarLinea(accs, step, p);
}

const GA = 38;
const GB = 62;
const RA_ = 90;

function accsSuma(): Acc[] {
  const VA: Pt = [60, 150];
  const VB: Pt = [330, 150];
  const VC: Pt = [150, 330];
  const r = RA_;
  const A0 = enCirculo(VA, r, 0);
  const A1 = enCirculo(VA, r, GA);
  const B0 = enCirculo(VB, r, 0);
  const B1 = enCirculo(VB, r, GB);
  const C0 = enCirculo(VC, r, 0);
  const T1 = enCirculo(VC, r, GA);
  const T2 = enCirculo(VC, r, GA + GB);
  const cA = dist(A0, A1);
  const cB = dist(B0, B1);
  return [
    { k: "entrar", paso: 1, n: VA, m: enCirculo(VA, r, -4) },
    { k: "arco", paso: 1, c: VA, r, a1: -4, a2: GA + 8 },
    { k: "marca", paso: 1, p: A0, texto: "1", dx: 4, dy: 18 },
    { k: "marca", paso: 1, p: A1, texto: "2", dx: 6, dy: -6 },
    { k: "ir", paso: 1, n: VB, m: enCirculo(VB, r, -4) },
    { k: "arco", paso: 1, c: VB, r, a1: -4, a2: GB + 8 },
    { k: "marca", paso: 1, p: B0, color: AZUL, texto: "3", dx: 4, dy: 18 },
    { k: "marca", paso: 1, p: B1, color: AZUL, texto: "4", dx: 6, dy: -6 },
    { k: "ir", paso: 1, n: VC, m: enCirculo(VC, r, -4) },
    { k: "arco", paso: 1, c: VC, r, a1: -4, a2: GA + GB + 10 },
    { k: "marca", paso: 1, p: C0, color: VERDE, texto: "1", dx: 4, dy: 18 },
    { k: "ir", paso: 2, n: A0, m: A1 },
    { k: "ir", paso: 2, n: C0, m: enCirculo(C0, cA, angDe(C0, T1) - 14) },
    { k: "arco", paso: 2, c: C0, r: cA, a1: angDe(C0, T1) - 14, a2: angDe(C0, T1) + 14 },
    { k: "marca", paso: 2, p: T1, texto: "2", dx: 8, dy: -4 },
    { k: "rayo", paso: 2, v: VC, a: GA, len: 230, color: AMBAR },
    { k: "ir", paso: 3, n: B0, m: B1 },
    { k: "ir", paso: 3, n: T1, m: enCirculo(T1, cB, angDe(T1, T2) - 14) },
    { k: "arco", paso: 3, c: T1, r: cB, a1: angDe(T1, T2) - 14, a2: angDe(T1, T2) + 14 },
    { k: "marca", paso: 3, p: T2, color: AZUL, texto: "4", dx: 8, dy: -4 },
    { k: "rayo", paso: 3, v: VC, a: GA + GB, len: 230, color: VERDE },
    { k: "ang", paso: 4, v: VC, a1: 0, a2: GA + GB, r: 40, color: VERDE, texto: "C = A + B", dr: 22 },
  ];
}

export function SumaAngulos({ block }: { block: BenchBlock }) {
  const [step, setStep] = usePaso();
  const VA: Pt = [60, 150];
  const VB: Pt = [330, 150];
  const VC: Pt = [150, 330];
  const accs = accsSuma();
  const { nodos, compas } = useLinea(step, accs);
  return (
    <Hoja scene="suma-angulos-compas" block={block} step={step} setStep={setStep} label="Hoja con dos ángulos y su suma con el compás" testId="bench-suma-angulos">
      <AnguloDato v={VA} ang={GA} r={RA_} color={AMBAR} nombre="A" />
      <AnguloDato v={VB} ang={GB} r={RA_} color={AZUL} nombre="B" />
      {step >= 1 ? (
        <>
          <Rayo v={VC} a={0} len={260} />
          <Marca p={VC} />
          <Txt p={[VC[0] - 18, VC[1] + 18]}>V</Txt>
        </>
      ) : null}
      {nodos}
      <Titulo>Suma de ángulos</Titulo>
      {compas}
    </Hoja>
  );
}

function accsDiferencia(): Acc[] {
  const VA: Pt = [60, 150];
  const VB: Pt = [330, 150];
  const VC: Pt = [150, 330];
  const r = RA_;
  const A0 = enCirculo(VA, r, 0);
  const A1 = enCirculo(VA, r, GB);
  const B0 = enCirculo(VB, r, 0);
  const B1 = enCirculo(VB, r, GA);
  const C0 = enCirculo(VC, r, 0);
  const T1 = enCirculo(VC, r, GB);
  const T2 = enCirculo(VC, r, GB - GA);
  const cA = dist(A0, A1);
  const cB = dist(B0, B1);
  return [
    { k: "entrar", paso: 1, n: VA, m: enCirculo(VA, r, -4) },
    { k: "arco", paso: 1, c: VA, r, a1: -4, a2: GB + 8 },
    { k: "marca", paso: 1, p: A0, texto: "1", dx: 4, dy: 18 },
    { k: "marca", paso: 1, p: A1, texto: "2", dx: 6, dy: -6 },
    { k: "ir", paso: 1, n: VB, m: enCirculo(VB, r, -4) },
    { k: "arco", paso: 1, c: VB, r, a1: -4, a2: GA + 8 },
    { k: "marca", paso: 1, p: B0, color: AZUL, texto: "3", dx: 4, dy: 18 },
    { k: "marca", paso: 1, p: B1, color: AZUL, texto: "4", dx: 6, dy: -6 },
    { k: "ir", paso: 1, n: VC, m: enCirculo(VC, r, -4) },
    { k: "arco", paso: 1, c: VC, r, a1: -4, a2: GB + 10 },
    { k: "marca", paso: 1, p: C0, color: VERDE, texto: "1", dx: 4, dy: 18 },
    { k: "ir", paso: 1, n: A0, m: A1 },
    { k: "ir", paso: 1, n: C0, m: enCirculo(C0, cA, angDe(C0, T1) - 14) },
    { k: "arco", paso: 1, c: C0, r: cA, a1: angDe(C0, T1) - 14, a2: angDe(C0, T1) + 14 },
    { k: "marca", paso: 1, p: T1, texto: "2", dx: 8, dy: -4 },
    { k: "rayo", paso: 1, v: VC, a: GB, len: 230, color: AMBAR },
    { k: "ir", paso: 2, n: B0, m: B1 },
    { k: "ir", paso: 2, n: T1, m: enCirculo(T1, cB, angDe(T1, T2) + 14) },
    { k: "arco", paso: 2, c: T1, r: cB, a1: angDe(T1, T2) + 14, a2: angDe(T1, T2) - 14 },
    { k: "marca", paso: 2, p: T2, color: AZUL, texto: "4", dx: 8, dy: 14 },
    { k: "rayo", paso: 2, v: VC, a: GB - GA, len: 230, color: VERDE },
    { k: "ang", paso: 3, v: VC, a1: 0, a2: GB - GA, r: 36, color: VERDE, texto: "C = A − B", dr: 22 },
  ];
}

export function DiferenciaAngulos({ block }: { block: BenchBlock }) {
  const [step, setStep] = usePaso();
  const VA: Pt = [60, 150];
  const VB: Pt = [330, 150];
  const VC: Pt = [150, 330];
  const { nodos, compas } = useLinea(step, accsDiferencia());
  return (
    <Hoja scene="diferencia-angulos-compas" block={block} step={step} setStep={setStep} label="Hoja con dos ángulos y su diferencia con el compás" testId="bench-dif-angulos">
      <AnguloDato v={VA} ang={GB} r={RA_} color={AMBAR} nombre="A" />
      <AnguloDato v={VB} ang={GA} r={RA_} color={AZUL} nombre="B" />
      {step >= 1 ? (
        <>
          <Rayo v={VC} a={0} len={260} />
          <Marca p={VC} />
          <Txt p={[VC[0] - 18, VC[1] + 18]}>V</Txt>
        </>
      ) : null}
      {nodos}
      <Titulo>Diferencia de ángulos</Titulo>
      {compas}
    </Hoja>
  );
}

/* ───────────── Bisectriz (segundo método) y división de un ángulo ───────────── */

const BS_A: Pt = [90, 200];
const BS_ANG = 40;
const BS_R = 200;
const BS_R2 = 270;

function bisectriz2Puntos() {
  const p1 = enCirculo(BS_A, BS_R, -BS_ANG / 2);
  const p2 = enCirculo(BS_A, BS_R, BS_ANG / 2);
  const p3 = enCirculo(BS_A, BS_R2, -BS_ANG / 2);
  const p4 = enCirculo(BS_A, BS_R2, BS_ANG / 2);
  // corte de las rectas 2-3 y 1-4 (se cruzan sobre la bisectriz)
  const s1: Pt = [p3[0] - p2[0], p3[1] - p2[1]];
  const s2: Pt = [p4[0] - p1[0], p4[1] - p1[1]];
  const t = ((p1[0] - p2[0]) * s2[1] - (p1[1] - p2[1]) * s2[0]) / (s1[0] * s2[1] - s1[1] * s2[0]);
  const B: Pt = [p2[0] + s1[0] * t, p2[1] + s1[1] * t];
  return { p1, p2, p3, p4, B };
}

function accsBisectriz2(): Acc[] {
  const { p1, p2, p3, p4, B } = bisectriz2Puntos();
  const h = BS_ANG / 2 + 6;
  return [
    { k: "entrar", paso: 1, n: BS_A, m: enCirculo(BS_A, BS_R, -h) },
    { k: "arco", paso: 1, c: BS_A, r: BS_R, a1: -h, a2: h },
    { k: "marca", paso: 1, p: p1, texto: "1", dx: 6, dy: 16 },
    { k: "marca", paso: 1, p: p2, texto: "2", dx: 6, dy: -6 },
    { k: "ir", paso: 2, n: BS_A, m: enCirculo(BS_A, BS_R2, -h) },
    { k: "arco", paso: 2, c: BS_A, r: BS_R2, a1: -h, a2: h, color: AZUL },
    { k: "marca", paso: 2, p: p3, color: AZUL, texto: "3", dx: 6, dy: 16 },
    { k: "marca", paso: 2, p: p4, color: AZUL, texto: "4", dx: 6, dy: -6 },
    { k: "salir", paso: 3 },
    { k: "recta", paso: 3, a: p2, b: p3 },
    { k: "recta", paso: 3, a: p1, b: p4 },
    { k: "marca", paso: 3, p: B, color: VERDE, texto: "B", dx: -4, dy: -10 },
    { k: "rayo", paso: 4, v: BS_A, a: 0, len: 440, color: VERDE },
  ];
}

export function BisectrizSegundoMetodo({ block }: { block: BenchBlock }) {
  const [step, setStep] = usePaso();
  const { nodos, compas } = useLinea(step, accsBisectriz2());
  return (
    <Hoja scene="bisectriz-segundo-metodo" block={block} step={step} setStep={setStep} label="Hoja con el segundo método de la bisectriz de un ángulo" testId="bench-bisectriz-2">
      <Rayo v={BS_A} a={-BS_ANG / 2} len={440} />
      <Rayo v={BS_A} a={BS_ANG / 2} len={440} />
      <Marca p={BS_A} />
      <Txt p={[BS_A[0] - 18, BS_A[1] + 18]}>A</Txt>
      {nodos}
      {step >= 4 ? <Txt p={[24, 58]} color={VERDE} size={13}>bisectriz: la recta A–B</Txt> : null}
      <Titulo>Bisectriz de un ángulo: segundo método</Titulo>
      {compas}
    </Hoja>
  );
}

const DV_V: Pt = [90, 200];
const DV_ANG = 64;
const DV_RR = 150;

function accsDivision(): Acc[] {
  const V = DV_V;
  const m = DV_ANG / 2;
  const P = enCirculo(V, DV_RR, -m);
  const Q = enCirculo(V, DV_RR, m);
  const accs: Acc[] = [
    { k: "entrar", paso: 0, n: V, m: enCirculo(V, DV_RR, -m - 6) },
    { k: "arco", paso: 0, c: V, r: DV_RR, a1: -m - 6, a2: m + 6 },
    { k: "marca", paso: 0, p: P, color: INK },
    { k: "marca", paso: 0, p: Q, color: INK },
    ...bisecar(0, V, -m, m, DV_RR, VERDE, { len: 340, hastaArcos: 0 }),
    { k: "marca", paso: 0, p: enCirculo(V, DV_RR, 0), color: INK },
  ];
  // cuatro partes: bisectrices de cada mitad
  accs.push(...bisecar(1, V, -m, 0, DV_RR, AZUL, { len: 340, hastaArcos: 1, rapido: true }), ...bisecar(1, V, 0, m, DV_RR, AZUL, { len: 340, hastaArcos: 1, rapido: true }));
  [-m / 2, m / 2].forEach((a) => accs.push({ k: "marca", paso: 1, p: enCirculo(V, DV_RR, a), color: INK }));
  // ocho partes
  [[-m, -m / 2], [-m / 2, 0], [0, m / 2], [m / 2, m]].forEach(([a1, a2]) => accs.push(...bisecar(2, V, a1, a2, DV_RR, AMBAR, { len: 340, hastaArcos: 2, rapido: true })));
  return accs;
}

export function DivisionAngulo({ block }: { block: BenchBlock }) {
  const [step, setStep] = usePaso();
  const V = DV_V;
  const { nodos, compas } = useLinea(step, accsDivision());
  const etiq = ["bisectriz c: 2 partes iguales", "bisectrices d y e: 4 partes iguales", "y así: 8, 16… partes iguales"][Math.min(step, 2)];
  return (
    <Hoja scene="division-angulo-2n" block={block} step={step} setStep={setStep} label="Hoja con la división de un ángulo en 2, 4 y 8 partes iguales" testId="bench-division-angulo">
      <Rayo v={V} a={-DV_ANG / 2} len={360} />
      <Rayo v={V} a={DV_ANG / 2} len={360} />
      <Marca p={V} />
      <Txt p={[V[0] - 20, V[1] + 18]}>V</Txt>
      {nodos}
      <Titulo sub={step === 0 ? "ángulo de vértice V y lados a y b" : etiq}>División de un ángulo en 2, 4, 8… partes iguales</Titulo>
      {compas}
    </Hoja>
  );
}

/* ───────────── Construcción de ángulos con el compás ───────────── */

const CA_O: Pt = [110, 300];
const CA_R = 190;
const CA_A: Pt = [CA_O[0] + CA_R, CA_O[1]];

function accsConstruccion(): Acc[] {
  const O = CA_O;
  const R = CA_R;
  const B = enCirculo(O, R, 60);
  const lado = R + 30;
  return [
    // 60°: arcos iguales con centros en O y en A
    { k: "entrar", paso: 0, n: O, m: CA_A },
    { k: "arco", paso: 0, c: O, r: R, a1: 0, a2: 72, hasta: 2 },
    { k: "ir", paso: 0, n: CA_A, m: enCirculo(CA_A, R, 136) },
    { k: "arco", paso: 0, c: CA_A, r: R, a1: 136, a2: 104, hasta: 0 },
    { k: "marca", paso: 0, p: B, texto: "B", dx: 6, dy: -6, hasta: 2 },
    { k: "rayo", paso: 0, v: O, a: 60, len: lado, color: AMBAR, hasta: 2 },
    { k: "ang", paso: 0, hasta: 0, v: O, a1: 0, a2: 60, r: 60, color: AMBAR, texto: "60°" },
    // 30°: bisectriz del ángulo de 60°
    ...bisecar(1, O, 0, 60, R, VERDE, { len: lado, hastaArcos: 1, hastaRayo: 2 }),
    { k: "marca", paso: 1, p: enCirculo(O, R, 30), color: INK, hasta: 2 },
    { k: "ang", paso: 1, hasta: 1, v: O, a1: 0, a2: 30, r: 70, color: VERDE, texto: "30°" },
    // 15°: bisectriz del ángulo de 30°
    ...bisecar(2, O, 0, 30, R, VERDE, { len: lado, hastaArcos: 2, hastaRayo: 2 }),
    { k: "ang", paso: 2, hasta: 2, v: O, a1: 0, a2: 15, r: 110, color: VERDE, texto: "15°" },
    // 45°: bisectriz del ángulo recto
    { k: "ir", paso: 3, n: O, m: CA_A },
    { k: "arco", paso: 3, c: O, r: R, a1: 0, a2: 100, hasta: 4 },
    { k: "marca", paso: 3, p: enCirculo(O, R, 90), color: INK, texto: "C", dx: 6, dy: -6, hasta: 4 },
    ...bisecar(3, O, 0, 90, R, VERDE, { len: lado, hastaArcos: 3, hastaRayo: 4 }),
    { k: "marca", paso: 3, p: enCirculo(O, R, 45), color: INK, hasta: 4 },
    { k: "ang", paso: 3, hasta: 3, v: O, a1: 0, a2: 45, r: 80, color: VERDE, texto: "45°" },
    // 22° 30′: bisectriz del ángulo de 45°
    ...bisecar(4, O, 0, 45, R, VERDE, { len: lado, hastaArcos: 4, hastaRayo: 4 }),
    { k: "ang", paso: 4, hasta: 4, v: O, a1: 0, a2: 22.5, r: 130, color: VERDE, texto: "22° 30′", dr: 18 },
    // 75°: 60° + 15° (la bisectriz de COB = 30°)
    { k: "ir", paso: 5, n: O, m: enCirculo(O, R, 55) },
    { k: "arco", paso: 5, c: O, r: R, a1: 55, a2: 95 },
    { k: "marca", paso: 5, p: enCirculo(O, R, 60), color: INK, texto: "B", dx: 8, dy: -4 },
    { k: "marca", paso: 5, p: enCirculo(O, R, 90), color: INK, texto: "C", dx: 8, dy: -4 },
    ...bisecar(5, O, 60, 90, R, VERDE, { len: lado }),
    { k: "ang", paso: 5, hasta: 5, v: O, a1: 0, a2: 75, r: 95, color: VERDE, texto: "75°", dr: 22 },
  ];
}

export function ConstruccionAngulos({ block }: { block: BenchBlock }) {
  const [step, setStep] = usePaso();
  const O = CA_O;
  const A = CA_A;
  const R = CA_R;
  const titulos = ["60°", "30°", "15°", "45°", "22° 30′", "75°"];
  const notas = ["arcos iguales con centros en O y en A", "bisectriz c del ángulo de 60°", "bisectriz d del ángulo de 30°", "bisectriz d del ángulo AOC de 90°", "bisectriz del ángulo de 45°", "60° + 15° = 75° (15° es la mitad de COB = 30°)"];
  const { nodos, compas } = useLinea(step, accsConstruccion());
  const lado = (a: number, key: string) => <Rayo key={key} v={O} a={a} len={R + 30} color="#6b7480" w={1.2} />;
  return (
    <Hoja scene="construccion-angulos" block={block} step={step} setStep={setStep} label="Hoja con la construcción de ángulos de 60°, 30°, 15°, 45°, 22° 30′ y 75°" testId="bench-construccion-angulos">
      <Seg a={[40, O[1]]} b={[580, O[1]]} w={1.6} />
      <Marca p={O} />
      <Txt p={[O[0] - 18, O[1] + 18]}>O</Txt>
      <Marca p={A} />
      <Txt p={[A[0] - 4, A[1] + 18]}>A</Txt>
      {step === 3 || step === 4 ? <g key="recto"><Rayo v={O} a={90} len={R + 30} color="#6b7480" w={1.2} /><path d={`M${O[0] + 16} ${O[1]} v-16 h-16`} fill="none" stroke={AMBAR} strokeWidth="1.5" /></g> : null}
      {step === 5 ? [lado(60, "l60"), <Rayo key="l90" v={O} a={90} len={R + 30} color="#6b7480" w={1.2} />] : null}
      {nodos}
      <Txt p={[24, 58]} color={AZUL} size={13}>{notas[step]}</Txt>
      <Titulo>{`Ángulo de ${titulos[step]}`}</Titulo>
      {compas}
    </Hoja>
  );
}

/* ───────────── Paralela por un punto con el compás ───────────── */

export const PAR_P: Pt = [300, 150];
export const PAR_Y = 300;
export const PAR_R = 170;
const PAR_DX = Math.sqrt(PAR_R * PAR_R - (PAR_Y - PAR_P[1]) ** 2);
export const PAR_N: Pt = [PAR_P[0] + PAR_DX, PAR_Y];
export const PAR_M: Pt = [PAR_N[0] - PAR_R, PAR_Y];
export const PAR_R2: Pt = [PAR_P[0] + PAR_R, PAR_P[1]];

export function ParaleloCompas({ block }: { block: BenchBlock }) {
  const [step, setStep] = usePaso();
  const p = useProgreso(step, step === 1 || step === 2 || step === 4 ? 3600 : 1);
  const MP = dist(PAR_M, PAR_P);
  const nodos: ReactNode[] = [];
  nodos.push(<Seg key="t" a={[60, PAR_Y]} b={[580, PAR_Y]} w={1.8} />, <Txt key="tt" p={[560, PAR_Y - 8]}>t</Txt>, <Marca key="p" p={PAR_P} />, <Txt key="tp" p={[PAR_P[0] - 18, PAR_P[1] - 8]}>P</Txt>);
  let comp: ReturnType<typeof poseCompas> | null = null;
  if (step >= 1) nodos.push(<ArcoAnim key="a1" c={PAR_P} r={PAR_R} a1={-66} a2={6} t={step === 1 ? p : 1} />);
  if (step >= 1 && (step > 1 || p > 0.95)) nodos.push(<Marca key="n" p={PAR_N} color={AMBAR} r={4} />, <Txt key="tn" p={[PAR_N[0] - 4, PAR_N[1] + 20]} color={AMBAR}>N</Txt>);
  if (step >= 2) nodos.push(<ArcoAnim key="a2" c={PAR_N} r={PAR_R} a1={118} a2={182} t={step === 2 ? p : 1} />);
  if (step >= 2 && (step > 2 || p > 0.95)) nodos.push(<Marca key="m" p={PAR_M} color={AMBAR} r={4} />, <Txt key="tm" p={[PAR_M[0] - 16, PAR_M[1] + 20]} color={AMBAR}>M</Txt>);
  if (step === 3) nodos.push(<Seg key="mp" a={PAR_M} b={PAR_P} color={VERDE} w={2} dash="6 4" />);
  if (step >= 4) nodos.push(<ArcoAnim key="a3" c={PAR_N} r={MP} a1={36} a2={82} t={step === 4 ? p : 1} />, <Marca key="r" p={PAR_R2} color={VERDE} r={4.5} />, <Txt key="tr" p={[PAR_R2[0] + 6, PAR_R2[1] - 6]} color={VERDE} size={15}>R</Txt>);
  if (step >= 5) nodos.push(<ReglaTrazando key="par" a={PAR_P} b={PAR_R2} p={1} ext={90} color={VERDE} />, <Txt key="np" p={[24, 58]} color={VERDE} size={13}>p ∥ t por P</Txt>);
  if (step === 1) comp = poseCompas(PAR_P, enCirculo(PAR_P, PAR_R, lerp(-66, 6, p)));
  if (step === 2) comp = poseCompas(PAR_N, enCirculo(PAR_N, PAR_R, lerp(118, 182, p)));
  if (step === 3) comp = poseCompas(PAR_M, PAR_P);
  if (step === 4) comp = poseCompas(PAR_N, enCirculo(PAR_N, MP, lerp(36, 82, p)));
  return (
    <Hoja scene="paralelo-compas" block={block} step={step} setStep={setStep} label="Hoja con la paralela a una recta por un punto trazada con el compás" testId="bench-paralelo-compas">
      {nodos}
      {comp ? (
        <g data-testid="bench-compas" pointerEvents="none">
          <Compas pose={comp.pose} open={comp.open} />
        </g>
      ) : null}
      <Titulo>Paralela a t por un punto P</Titulo>
    </Hoja>
  );
}

export const ANGULOS_GEOM = { GA, GB };
