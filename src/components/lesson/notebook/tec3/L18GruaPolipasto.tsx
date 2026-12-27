"use client";

import { useReducedMotion } from "@/lib/lesson/stage/use-reduced-motion";
import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, DimLine, ForceArrow, TPAL } from "../tec1/dibujo-tec";
import { ChallengeSheet, Chip, Lienzo, T, TheorySheet, index } from "./hoja";
import { Hoist } from "./mecanica";
import { Caption, SpecRow, TrayCard, n } from "./piezas";

/** Tecnología 3.º ESO · 03 Mecanismos y máquinas · 6. Grúas y polipastos. */

export const G = 9.8;
export const MASS = 400;
export const HEIGHT = 12;
export const MAX_TIME = 40;
export const MOTOR = 1800;
export const SAFETY = 5;
/** Tramos de cable que sostienen la carga y rendimiento orientativo de sus poleas. */
export const FALLS = [
  { n: 1, eta: 0.95 },
  { n: 2, eta: 0.9 },
  { n: 4, eta: 0.81 },
] as const;
/** Diámetro del cable en mm y fuerza que lo rompe, en N. */
export const CABLES = [
  { d: 4, breaks: 8000 },
  { d: 6, breaks: 18000 },
  { d: 8, breaks: 32000 },
] as const;
/** Velocidad a la que el torno recoge cable, en m/s. */
export const REEL = [0.4, 0.8, 1.2] as const;

export type Crane = { falls: number; cable: number; reel: number };

export const weight = MASS * G;
export const pull = (c: Crane) => weight / FALLS[c.falls].n;
export const safety = (c: Crane) => Math.round((CABLES[c.cable].breaks / pull(c)) * 10) / 10;
export const loadSpeed = (c: Crane) => Math.round((REEL[c.reel] / FALLS[c.falls].n) * 100) / 100;
export const power = (c: Crane) => Math.round((weight * loadSpeed(c)) / FALLS[c.falls].eta);
export const liftTime = (c: Crane) => Math.round((HEIGHT / loadSpeed(c)) * 10) / 10;

export function checkCrane(c: Crane) {
  if (safety(c) < SAFETY) return { ok: false, message: `Cada tramo soporta ${n(pull(c), 0)} N y el cable de ${CABLES[c.cable].d} mm se rompe a ${CABLES[c.cable].breaks} N: el coeficiente de seguridad es ${n(safety(c), 1)} y debe ser ${SAFETY}.` };
  if (power(c) > MOTOR) return { ok: false, message: `El motor se para: subir a ${n(loadSpeed(c))} m/s pide ${power(c)} W y da ${MOTOR}. Recoge el cable más despacio o usa más tramos.` };
  if (liftTime(c) > MAX_TIME) return { ok: false, message: `La carga sube segura, pero tarda ${n(liftTime(c), 1)} s y el máximo es ${MAX_TIME}. Con ${FALLS[c.falls].n} tramos hay que recoger ${HEIGHT * FALLS[c.falls].n} m de cable.` };
  return { ok: true, message: `Sube en ${n(liftTime(c), 1)} s con ${power(c)} W. Recoge ${HEIGHT * FALLS[c.falls].n} m de cable y su coeficiente de seguridad es ${n(safety(c), 1)}.` };
}

type State = Crane & { checked: boolean };
const INITIAL: State = { falls: 0, cable: 0, reel: 2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { falls: index(s.falls, 3, 0), cable: index(s.cable, 3, 0), reel: index(s.reel, 3, 2), checked: s.checked === true };
};

function Load({ id, cx, y, text, w = 62 }: { id: string; cx: number; y: number; text: string; w?: number }) {
  return (
    <g pointerEvents="none">
      <rect x={cx - w / 2} y={y} width={w} height={34} rx={3} fill={`url(#${id}-steel-dark)`} stroke={TPAL.ink} />
      <T x={cx} y={y + 22} size={13.5} bold color="#ffffff">
        {text}
      </T>
    </g>
  );
}

function FallsScene({ beat }: { beat: number }) {
  const cases = [
    { k: 1, x: 66, cx: 66, f: "1960 N" },
    { k: 2, x: 204, cx: 215, f: "980 N" },
    { k: 4, x: 348, cx: 381, f: "490 N" },
  ];
  return (
    <Lienzo label="La misma carga sostenida por uno, dos y cuatro tramos de cable">
      {(id) =>
        cases.map((c, j) =>
          beat >= j ? (
            <g key={c.k}>
              <Hoist id={id} x={c.x} top={48} bottom={184} n={c.k} pullTo={150} />
              <Load id={id} cx={c.cx} y={192} text="200 kg" />
              <ForceArrow x1={c.x + c.k * 22} y1={150} x2={c.x + c.k * 22} y2={176} color={TPAL.warn} />
              <T x={c.cx} y={26} size={14} bold color={TPAL.blueprintDark}>
                {c.k === 1 ? "1 tramo" : `${c.k} tramos`}
              </T>
              <Badge x={c.cx + 6} y={256} text={`tira ${c.f}`} tone={j === 2 ? "ok" : "blue"} />
            </g>
          ) : null,
        )
      }
    </Lienzo>
  );
}

function CableScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="Con dos tramos, para subir la carga 10 m hay que recoger 20 m de cable">
      {(id) => (
        <>
          <Hoist id={id} x={120} top={36} bottom={beat >= 1 ? 140 : 226} n={2} s={26} pullTo={250} />
          <Load id={id} cx={133} y={beat >= 1 ? 148 : 234} text="1960 N" />
          {beat >= 1 && <DimLine x1={92} y1={148} x2={92} y2={234} label="10 m" offset={28} />}
          {beat >= 1 && <ForceArrow x1={172} y1={226} x2={172} y2={286} color={TPAL.warn} />}
          {beat >= 1 && (
            <T x={186} y={262} size={14} bold anchor="start" color={TPAL.warn}>
              980 N; 20 m
            </T>
          )}
          {beat >= 2 && (
            <g>
              <T x={372} y={100} size={14} bold color={TPAL.blueprintDark}>
                trabajo de la carga
              </T>
              <T x={372} y={124} size={15}>
                1960 × 10 = 19 600 J
              </T>
              <T x={372} y={170} size={14} bold color={TPAL.warn}>
                trabajo del cable
              </T>
              <T x={372} y={194} size={15}>
                980 × 20 = 19 600 J
              </T>
              <Badge x={372} y={234} text="el mismo trabajo" tone="ok" />
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function PowerScene({ beat }: { beat: number }) {
  const bars = [
    { name: "a 0,2 m/s", w: 560, c: "#93c5fd" },
    { name: "a 0,4 m/s", w: 1120, c: "#fb923c" },
  ];
  return (
    <Lienzo label="Subir 200 kg al doble de velocidad pide el doble de potencia">
      {() => (
        <>
          <line x1={90} x2={390} y1={240} y2={240} stroke={TPAL.ink} strokeWidth={1.4} />
          {bars.map((b, k) =>
            beat >= k + 1 ? (
              <g key={b.name}>
                <rect x={130 + k * 130} y={240 - b.w / 6.6} width={90} height={b.w / 6.6} rx={3} fill={b.c} stroke={TPAL.ink} strokeWidth={1.1} />
                <T x={175 + k * 130} y={228 - b.w / 6.6} size={17} bold>
                  {`${b.w} W`}
                </T>
                <T x={175 + k * 130} y={262} size={14} color={TPAL.muted}>
                  {b.name}
                </T>
              </g>
            ) : null,
          )}
          <T x={240} y={22} size={14} bold color={TPAL.blueprintDark}>
            subir 200 kg; rendimiento 70 %
          </T>
          {beat >= 2 && <Badge x={240} y={294} text="en la mitad de tiempo; doble de potencia" tone="warn" />}
        </>
      )}
    </Lienzo>
  );
}

function SafetyScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="Un cable que trabaja a 3000 N y se rompe a 18 000 N tiene un coeficiente de seguridad de 6">
      {(id) => (
        <>
          <rect x={56} y={36} width={90} height={12} fill={`url(#${id}-steel-dark)`} stroke={TPAL.steelStroke} />
          <line x1={101} x2={101} y1={48} y2={196} stroke={TPAL.copperDark} strokeWidth={7} />
          <line x1={101} x2={101} y1={48} y2={196} stroke={TPAL.copperLight} strokeWidth={2} strokeDasharray="5 5" />
          <Load id={id} cx={101} y={196} text="3000 N" w={76} />
          <T x={101} y={254} size={13} color={TPAL.muted}>
            cable de 6 mm
          </T>
          <rect x={210} y={92} width={36} height={16} fill="#86efac" stroke={TPAL.ok} />
          <T x={210} y={82} size={13} bold anchor="start" color={TPAL.ok}>
            trabaja a 3000 N
          </T>
          {beat >= 1 && (
            <g>
              <rect x={210} y={152} width={216} height={16} fill="#fdba74" stroke={TPAL.warn} />
              <T x={210} y={142} size={13} bold anchor="start" color={TPAL.warn}>
                se rompe a 18 000 N
              </T>
            </g>
          )}
          {beat >= 2 && <Badge x={318} y={210} text="coeficiente de seguridad; 6" tone="ok" />}
          {beat >= 2 && (
            <T x={318} y={244} size={12.5} color={TPAL.muted}>
              margen para tirones, desgaste y nudos
            </T>
          )}
        </>
      )}
    </Lienzo>
  );
}

function CraneScene({ state, onChange }: { state: State; onChange: (c: Crane) => void }) {
  const reduced = useReducedMotion();
  const tested = state.checked;
  const fall = FALLS[state.falls];
  const unsafe = tested && safety(state) < SAFETY;
  const stalled = tested && !unsafe && power(state) > MOTOR;
  const slow = tested && !unsafe && !stalled && liftTime(state) > MAX_TIME;
  const up = tested && !unsafe && !stalled;
  const s = 18;
  const x = 66;
  const cx = fall.n === 1 ? x : x + ((fall.n - 1) / 2) * s;
  const bottom = up ? 120 : 185;
  const winchX = x + fall.n * s;
  const set = (d: Partial<Crane>) => onChange({ falls: state.falls, cable: state.cable, reel: state.reel, ...d });
  const text = unsafe ? "cable sin margen" : stalled ? "el motor se para" : slow ? `llega en ${n(liftTime(state), 1)} s` : `arriba en ${n(liftTime(state), 1)} s`;
  return (
    <Lienzo label={`Grúa con ${fall.n} ${fall.n === 1 ? "tramo" : "tramos"}, cable de ${CABLES[state.cable].d} mm y torno a ${n(REEL[state.reel])} m/s`}>
      {(id) => (
        <>
          <Hoist id={id} x={x} s={s} top={30} bottom={bottom} n={fall.n} width={1.4 + state.cable * 0.9} color={unsafe ? TPAL.warn : TPAL.copperDark} pullTo={250} />
          <g style={{ transform: `translateY(${bottom - 210}px)`, transition: reduced ? "none" : "transform 0.6s ease-in-out" }}>
            <Load id={id} cx={cx} y={218} text={`${MASS} kg`} w={58} />
          </g>
          <circle cx={winchX + 12} cy={256} r={13} fill={`url(#${id}-copper)`} stroke={TPAL.copperDark} strokeWidth={1.5} />
          <rect x={winchX + 25} y={244} width={44} height={25} rx={4} fill={stalled ? "#fdba74" : `url(#${id}-steel-dark)`} stroke={TPAL.ink} />
          <T x={winchX + 47} y={284} size={12} bold color={TPAL.muted}>
            {`${MOTOR} W`}
          </T>
          {tested && <Badge x={118} y={306} text={text} tone={unsafe || stalled || slow ? "warn" : "ok"} />}

          <Caption x={236} y={22} text="Tramos de cable" />
          {FALLS.map((f, k) => (
            <Chip key={f.n} x={236 + k * 77} y={28} w={73} text={String(f.n)} label={`tramos: ${f.n}`} active={state.falls === k} onPress={() => set({ falls: k })} />
          ))}
          <Caption x={236} y={72} text="Cable" />
          {CABLES.map((c, k) => (
            <TrayCard key={c.d} x={236} y={78 + k * 33} w={227} h={30} title={`${c.d} mm`} sub={`se rompe a ${c.breaks} N`} swatch={[TPAL.copperLight, "#f59e0b", TPAL.copperDark][k]} active={state.cable === k} label={`cable: ${c.d} mm`} onPress={() => set({ cable: k })} />
          ))}
          <T x={236} y={192} size={11} bold anchor="start" color={TPAL.muted}>
            el torno recoge; m/s
          </T>
          {REEL.map((v, k) => (
            <Chip key={v} x={236 + k * 77} y={198} w={73} text={n(v)} label={`torno: ${n(v)} m/s`} active={state.reel === k} onPress={() => set({ reel: k })} />
          ))}
          <SpecRow x={236} y={232} w={227} label={`seguridad de ${SAFETY} o más`} value={tested ? n(safety(state), 1) : "sin probar"} status={!tested ? "pending" : unsafe ? "fail" : "ok"} />
          <SpecRow x={236} y={258} w={227} label={`motor de ${MOTOR} W`} value={tested ? `pide ${power(state)} W` : "sin probar"} status={!tested ? "pending" : power(state) > MOTOR ? "fail" : "ok"} />
          <SpecRow x={236} y={284} w={227} label={`${HEIGHT} m en ${MAX_TIME} s`} value={tested ? (up ? `${n(liftTime(state), 1)} s` : "no sube") : "sin probar"} status={!tested ? "pending" : up && !slow ? "ok" : "fail"} />
        </>
      )}
    </Lienzo>
  );
}

export default function L18GruaPolipasto() {
  const [state, setState] = useNotebookState("tec3-18", INITIAL, validate);
  const result = state.checked ? checkCrane(state) : null;
  const pages: NotebookPage[] = [
    {
      title: "El peso se reparte entre los tramos",
      beats: 3,
      tutor: { say: ["Cuenta solo los tramos que suben desde la carga. El que va al torno no la sostiene."], doubts: [{ id: "poleas", label: "¿Y el peso de las poleas?", message: "Aquí no lo contamos. En una grúa real se suma al de la carga." }] },
    },
    { title: "Menos fuerza, más cable", beats: 3, tutor: { say: ["Al subir la carga 1 m, cada tramo se acorta 1 m. Con dos tramos hay que recoger 2 m."] } },
    {
      title: "Subir antes pide más potencia",
      beats: 3,
      tutor: { say: ["El trabajo es el mismo. La potencia dice en cuánto tiempo se hace."], doubts: [{ id: "eta", label: "¿Por qué se divide entre 0,7?", message: "Porque el motor debe dar también lo que se pierde en rozamientos." }] },
    },
    { title: "Un cable con margen", beats: 3, tutor: { say: ["La norma de cada máquina fija el coeficiente mínimo. Si se elevan personas, es mucho mayor."] } },
    {
      title: "Prepara la grúa de la obra",
      done: result?.ok === true,
      tutor: { say: ["Los tramos influyen en todo: en el cable, en la velocidad y en la potencia."], doubts: [{ id: "pista", label: "Dame una pista", message: "Para subir 12 m en 40 s, la carga debe ir a 0,3 m/s o más. Su velocidad es la del torno dividida entre los tramos." }] },
    },
  ];
  return (
    <Notebook lessonId="tec3-18" title="Grúas y polipastos: fuerza y potencia" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; polipasto"
              title="El peso se reparte entre los tramos"
              beat={beat}
              steps={[
                <div key="a">
                  <p>Una carga de 200 kg pesa:</p>
                  <Formula tex={String.raw`P = m \cdot g = 200 \cdot 9{,}8 = 1960\ \text{N}`} />
                </div>,
                <p key="b">Con una polea fija hay que tirar con esa misma fuerza. Si la sostienen dos tramos, cada uno soporta la mitad.</p>,
                <div key="c">
                  <p>Con n tramos:</p>
                  <Formula tex={String.raw`F = \dfrac{P}{n} = \dfrac{1960}{4} = 490\ \text{N}`} />
                </div>,
              ]}
            >
              <FallsScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; trabajo"
              title="Menos fuerza, más cable"
              beat={beat}
              steps={[
                <p key="a">Queremos subir la carga 10 m con dos tramos.</p>,
                <p key="b">Se tira con la mitad de fuerza, pero hay que recoger el doble de cable: 20 m.</p>,
                <p key="c">El trabajo, fuerza por distancia, no cambia. El polipasto no ahorra energía: hace la fuerza más manejable.</p>,
              ]}
            >
              <CableScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; potencia"
              title="Subir antes pide más potencia"
              beat={beat}
              steps={[
                <div key="a">
                  <p>La potencia del motor depende del peso, de la velocidad y del rendimiento:</p>
                  <Formula tex={String.raw`P = \dfrac{m \cdot g \cdot v}{\eta}`} />
                </div>,
                <div key="b">
                  <p>Para 200 kg a 0,2 m/s con un rendimiento del 70 %:</p>
                  <Formula tex={String.raw`\dfrac{200 \cdot 9{,}8 \cdot 0{,}2}{0{,}7} = 560\ \text{W}`} />
                </div>,
                <p key="c">Al doble de velocidad hace falta el doble: 1120 W.</p>,
              ]}
            >
              <PowerScene beat={beat} />
            </TheorySheet>
          );
        if (page === 3)
          return (
            <TheorySheet
              eyebrow="Explicar; seguridad"
              title="Un cable con margen"
              beat={beat}
              steps={[
                <p key="a">Un cable no se elige justo para su carga.</p>,
                <div key="b">
                  <p>El <strong>coeficiente de seguridad</strong> compara la fuerza que lo rompe con la que soporta:</p>
                  <Formula tex={String.raw`\dfrac{18\,000}{3000} = 6`} />
                </div>,
                <Note key="c" tone="blue">Nadie debe quedarse debajo de una carga suspendida, aunque el cable tenga margen.</Note>,
              ]}
            >
              <SafetyScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="elevar"
            title="Prepara la grúa de la obra"
            lead={<>Sube {MASS} kg a {HEIGHT} m en {MAX_TIME} s como máximo, con un motor de {MOTOR} W y un coeficiente de seguridad de {SAFETY} o más.</>}
            hint="Elige los tramos, el cable y la velocidad del torno en el dibujo. Elevar pone la grúa a prueba."
            action="Elevar"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <CraneScene state={state} onChange={(c) => setState({ ...c, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
