"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { CurrentFlow, Dot, TechBattery } from "../tec1/circuitos";
import { Badge, TPAL, q, useLiveClock } from "../tec1/dibujo-tec";
import { Res } from "../tec3/electronica";
import { ChallengeSheet, Lienzo, T, TheorySheet, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Fila, mark } from "./fila";

/** Tecnología 4.º ESO · 04 Electricidad y electrónica · 3. Circuitos mixtos y leyes de Kirchhoff. */

export const SOURCE = 12;
export const R1 = [2, 4, 8, 12] as const;
export const R2 = [6, 12, 18, 24] as const;
export const R3 = [3, 6, 12, 24] as const;
export const MAX_A = 2;
export const BAND: readonly [number, number] = [5.5, 6.5];
export type Mats = { r1: number; r2: number; r3: number };

export function solve(m: Mats) {
  const [a, b, c] = [R1[m.r1], R2[m.r2], R3[m.r3]];
  const par = (b * c) / (b + c);
  const i1 = SOURCE / (a + par);
  const v = i1 * par;
  return { par, i1, v, v1: i1 * a, i2: v / b, i3: v / c };
}
const inBand = (m: Mats) => solve(m).v >= BAND[0] && solve(m).v <= BAND[1];
const double = (m: Mats) => R2[m.r2] === 2 * R3[m.r3];
const safe = (m: Mats) => solve(m).i1 <= MAX_A + 1e-9;

export function checkMats(m: Mats) {
  const s = solve(m);
  if (!safe(m)) return { ok: false, message: `La fuente tendría que dar ${n(s.i1)} A y su límite es ${MAX_A}: se apaga. Hace falta más resistencia en el circuito.` };
  if (!inBand(m)) return { ok: false, message: `En R1 caen ${n(s.v1)} V y a las mantas les quedan ${n(s.v)}. ${s.v > BAND[1] ? "Es demasiado: R1 tiene que quedarse con más tensión." : "Es poco: R1 se queda con demasiada tensión."}` };
  if (!double(m)) return { ok: false, message: `La tensión es buena, pero la manta pequeña recibe ${n(s.i2)} A y la grande ${n(s.i3)}. A la misma tensión, el doble de corriente pide la mitad de resistencia.` };
  return { ok: true, message: `Entran ${n(s.i1)} A en el nudo y salen ${n(s.i2)} y ${n(s.i3)} A. Las tensiones también cuadran: ${n(s.v1)} + ${n(s.v)} = ${SOURCE} V.` };
}

type State = Mats & { checked: boolean };
const INITIAL: State = { r1: 0, r2: 0, r3: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { r1: index(s.r1, 4, 0), r2: index(s.r2, 4, 0), r3: index(s.r3, 4, 1), checked: s.checked === true };
};

function NodeScene({ beat }: { beat: number }) {
  const t = useLiveClock(true, 1);
  return (
    <Lienzo label={beat === 0 ? "Un nudo donde se unen tres cables" : "Entran 3 amperios y salen 1 y 2"}>
      {() => (
        <>
          <CurrentFlow points={[[50, 160], [230, 160]]} active phase={t} speed={60} width={5} />
          <CurrentFlow points={[[230, 160], [230, 80], [420, 80]]} active phase={t} speed={24} width={2.4} />
          <CurrentFlow points={[[230, 160], [230, 240], [420, 240]]} active phase={t} speed={42} width={3.8} />
          <circle cx={230} cy={160} r={9} fill={TPAL.accent} />
          <T x={250} y={167} size={19} bold anchor="start" color={TPAL.accent}>
            nudo
          </T>
          {beat >= 1 && (
            <g>
              <T x={130} y={142} size={22} bold color={TPAL.blueprint}>
                3 A
              </T>
              <T x={340} y={64} size={22} bold color={TPAL.ok}>
                1 A
              </T>
              <T x={340} y={274} size={22} bold color={TPAL.ok}>
                2 A
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

/** Pila, R1 en serie y dos ramas en paralelo. */
function Mixed({ x, y, w, h, labels, t, on, wide = 80 }: { x: number; y: number; w: number; h: number; labels: [string, string, string]; t: number; on: boolean; wide?: number }) {
  const m = x + w;
  const e = m + wide;
  const mid = y + h / 2;
  return (
    <g>
      <CurrentFlow points={[[x, mid], [x, y], [m, y]]} active={on} phase={t} />
      <CurrentFlow points={[[m, y], [m, y + h]]} active={on} phase={t} speed={22} />
      <CurrentFlow points={[[m, y], [e, y], [e, y + h], [m, y + h]]} active={on} phase={t} speed={36} />
      <CurrentFlow points={[[m, y + h], [x, y + h], [x, mid]]} active={on} phase={t} />
      <TechBattery x={x} y={mid} />
      <Res x={x + w / 2} y={y} label={labels[0]} size={15} />
      <Res x={m} y={mid} v label={labels[1]} size={15} />
      <Res x={e} y={mid} v label={labels[2]} size={15} />
      <Dot x={m} y={y} color={TPAL.accent} />
      <Dot x={m} y={y + h} color={TPAL.accent} />
    </g>
  );
}

function MeshScene({ beat }: { beat: number }) {
  const t = useLiveClock(true, 1);
  return (
    <Lienzo label={beat === 0 ? "Una malla con pila de 12 voltios y dos resistencias" : "Los 12 voltios de la pila se reparten en 6 y 6"}>
      {() => (
        <>
          <CurrentFlow points={[[90, 160], [90, 70], [350, 70], [350, 250], [90, 250], [90, 160]]} active phase={t} />
          <TechBattery x={90} y={160} />
          <Res x={220} y={70} label="2 Ω" size={17} />
          <Res x={350} y={160} v label="2 Ω" size={17} />
          <T x={66} y={166} size={20} bold anchor="end" color={TPAL.blueprint}>
            12 V
          </T>
          {beat >= 1 && (
            <g>
              <T x={220} y={104} size={20} bold color={TPAL.warn}>
                6 V
              </T>
              <T x={318} y={167} size={20} bold color={TPAL.warn}>
                6 V
              </T>
              <T x={220} y={186} size={22} bold color={TPAL.ok}>
                12 = 6 + 6
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function ReduceScene({ beat }: { beat: number }) {
  const t = useLiveClock(true, 1);
  return (
    <Lienzo label={["Circuito mixto de 2, 6 y 3 ohmios", "El paralelo equivale a 2 ohmios", "Con 4 ohmios en total pasan 3 amperios"][Math.min(beat, 2)]}>
      {() => (
        <>
          {beat === 0 ? (
            <Mixed x={80} y={70} w={170} h={170} wide={120} labels={["2 Ω", "6 Ω", "3 Ω"]} t={t} on />
          ) : (
            <g>
              <CurrentFlow points={[[80, 155], [80, 70], [310, 70], [310, 240], [80, 240], [80, 155]]} active phase={t} />
              <TechBattery x={80} y={155} />
              <Res x={190} y={70} label="2 Ω" size={17} />
              <Res x={310} y={155} v label="2 Ω" size={17} color={TPAL.accent} />
              <T x={327} y={184} size={15} anchor="start" color={TPAL.accent}>
                6 y 3 Ω juntas
              </T>
            </g>
          )}
          <T x={56} y={161} size={18} bold anchor="end" color={TPAL.blueprint}>
            12 V
          </T>
          {beat >= 2 && <Badge x={190} y={270} text="I = 12 / 4 = 3 A" tone="ok" w={130} />}
        </>
      )}
    </Lienzo>
  );
}

function MatsScene({ state, onChange }: { state: State; onChange: (m: Mats) => void }) {
  const m: Mats = { r1: state.r1, r2: state.r2, r3: state.r3 };
  const tested = state.checked;
  const s = solve(m);
  const res = checkMats(m);
  const runs = tested && safe(m);
  const t = useLiveClock(runs, 1);
  const manta = (x: number, w: number, amps: number, name: string) => (
    <g>
      <rect x={q(x - w / 2)} y={232} width={w} height={26} rx={6} fill="#f97316" fillOpacity={runs ? q(Math.min(0.75, amps * 0.55)) : 0.06} stroke={TPAL.copperDark} strokeWidth={1.8} />
      <T x={x} y={249} size={12.5} bold>
        {name}
      </T>
    </g>
  );
  return (
    <Lienzo label={`R1 de ${R1[m.r1]} ohmios en serie con dos mantas de ${R2[m.r2]} y ${R3[m.r3]} ohmios en paralelo`}>
      {() => (
        <>
          <Caption x={12} y={20} text="Mantas de un terrario; 12 V" />
          <Mixed x={34} y={62} w={92} h={130} wide={66} labels={[`${R1[m.r1]} Ω`, `${R2[m.r2]} Ω`, `${R3[m.r3]} Ω`]} t={t} on={runs} />
          <T x={80} y={86} size={13} bold color={TPAL.muted}>
            R1
          </T>
          {runs && (
            <g>
              <T x={62} y={180} size={14.5} bold color={TPAL.blueprint}>
                {`${n(s.i1)} A`}
              </T>
              <T x={126} y={212} size={14.5} bold color={TPAL.ok}>
                {`${n(s.i2)} A`}
              </T>
              <T x={196} y={212} size={14.5} bold color={TPAL.ok}>
                {`${n(s.i3)} A`}
              </T>
            </g>
          )}
          {manta(96, 58, s.i2, "pequeña")}
          {manta(186, 104, s.i3, "grande")}
          {tested && <Badge x={125} y={288} text={res.ok ? "terrario a punto" : !safe(m) ? "la fuente se apaga" : !inBand(m) ? "mala tensión" : "mal repartido"} tone={res.ok ? "ok" : "warn"} />}

          <Fila y={20} title="R1, en serie" options={R1.map((v) => `${v} Ω`)} active={m.r1} name="R1" onPick={(r1) => onChange({ ...m, r1 })} />
          <Fila y={66} title="Manta pequeña" options={R2.map((v) => `${v} Ω`)} active={m.r2} name="manta pequeña" onPick={(r2) => onChange({ ...m, r2 })} />
          <Fila y={112} title="Manta grande" options={R3.map((v) => `${v} Ω`)} active={m.r3} name="manta grande" onPick={(r3) => onChange({ ...m, r3 })} />
          <SpecRow x={256} y={170} w={208} label={`fuente ≤ ${MAX_A} A`} value={tested ? `${n(s.i1)} A` : "sin probar"} status={mark(tested, safe(m))} />
          <SpecRow x={256} y={198} w={208} label="mantas a 5,5–6,5 V" value={!tested ? "sin probar" : runs ? `${n(s.v)} V` : "0 V"} status={mark(tested, runs && inBand(m))} />
          <SpecRow x={256} y={226} w={208} label="la grande, el doble" value={!tested ? "sin probar" : runs ? `× ${n(s.i3 / s.i2)}` : "apagada"} status={mark(tested, runs && double(m))} />
        </>
      )}
    </Lienzo>
  );
}

export default function L23Kirchhoff() {
  const [state, setState] = useNotebookState("tec4-23", INITIAL, validate);
  const result = state.checked ? checkMats(state) : null;
  const pages: NotebookPage[] = [
    { title: "Lo que entra en un nudo, sale", beats: 2, tutor: { say: ["La corriente no se gasta ni se acumula en los empalmes."] } },
    { title: "La tensión se reparte en la malla", beats: 2, tutor: { say: ["Sal de la pila, da la vuelta completa y suma lo que cae en cada elemento."], doubts: [{ id: "malla", label: "¿Qué es una malla?", message: "Un camino cerrado del circuito: sale de un punto y vuelve a él sin repetir tramos." }] } },
    { title: "Reducir un circuito mixto", beats: 3, tutor: { say: ["Empieza por el paralelo y deja la serie para el final."], doubts: [{ id: "par", label: "¿Por qué el paralelo da menos?", message: "Porque se añade otro camino para la corriente. El conjunto siempre opone menos que la rama más pequeña." }] } },
    { title: "Reparte el calor de un terrario", done: result?.ok === true, tutor: { say: ["Para que a las mantas les llegue la mitad de los 12 V, R1 tiene que valer lo mismo que las dos juntas."], doubts: [{ id: "pista", label: "Dame una pista", message: "Prueba primero una pareja de mantas en la que una tenga el doble de ohmios. Calcula su equivalente y búscalo en R1." }] } },
  ];
  return (
    <Notebook lessonId="tec4-23" title="Circuitos mixtos y leyes de Kirchhoff" level="Tecnología; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; primera ley"
              title="Lo que entra en un nudo, sale"
              beat={beat}
              steps={[
                <p key="a">Un <strong>nudo</strong> es un punto donde se unen tres o más cables. Ahí la corriente se reparte.</p>,
                <div key="b">
                  <p>La suma de las corrientes que entran es igual a la suma de las que salen:</p>
                  <Formula tex={String.raw`3 = 1 + 2`} />
                  <p>Es la <strong>ley de los nudos</strong> de Kirchhoff.</p>
                </div>,
              ]}
            >
              <NodeScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; segunda ley"
              title="La tensión se reparte en la malla"
              beat={beat}
              steps={[
                <div key="a">
                  <p>Una <strong>malla</strong> es un camino cerrado. En esta pasan:</p>
                  <Formula tex={String.raw`I = \dfrac{12}{2 + 2} = 3\ \text{A}`} />
                </div>,
                <div key="b">
                  <p>En cada resistencia caen 3&nbsp;·&nbsp;2 = 6&nbsp;V. Al dar la vuelta, las caídas suman la tensión de la pila:</p>
                  <Formula tex={String.raw`12 = 6 + 6`} />
                  <p>Es la <strong>ley de las mallas</strong>.</p>
                </div>,
              ]}
            >
              <MeshScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; cálculo"
              title="Reducir un circuito mixto"
              beat={beat}
              steps={[
                <p key="a">Un circuito <strong>mixto</strong> tiene partes en serie y partes en paralelo. Se simplifica por pasos.</p>,
                <div key="b">
                  <p>Primero, el paralelo se cambia por una sola resistencia:</p>
                  <Formula tex={String.raw`\dfrac{6 \cdot 3}{6 + 3} = 2\ \Omega`} />
                </div>,
                <div key="c">
                  <p>Después se suma la serie, 2 + 2 = 4&nbsp;Ω, y se calcula la corriente: 3&nbsp;A.</p>
                  <Note tone="blue">Al paralelo le llegan 6&nbsp;V. Por la rama de 6&nbsp;Ω pasa 1&nbsp;A y por la de 3&nbsp;Ω, 2&nbsp;A.</Note>
                </div>,
              ]}
            >
              <ReduceScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="dos mantas térmicas"
            title="Reparte el calor de un terrario"
            lead={<>Las mantas trabajan entre 5,5 y 6,5&nbsp;V y la grande debe recibir el doble de corriente que la pequeña. La fuente es de 12&nbsp;V y {MAX_A}&nbsp;A.</>}
            hint="Elige las tres resistencias y conecta. R1 se queda con la tensión que sobra."
            action="Conectar la fuente"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <MatsScene state={state} onChange={(m) => setState({ ...m, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
