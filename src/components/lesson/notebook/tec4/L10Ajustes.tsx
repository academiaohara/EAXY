"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Turn, ChallengeSheet, Lienzo, T, TheorySheet, index } from "../tec3/hoja";
import { Caption, SpecRow } from "../tec3/piezas";
import { Fila, mark } from "./fila";

/** Tecnología 4.º ESO · 02 Materiales y fabricación · 4. Tolerancias y ajustes. */

/** Zonas de tolerancia en micras respecto a 20 mm: [mínima, máxima]. */
export type Zone = readonly [number, number];
export const SHAFTS: readonly Zone[] = [[-33, -20], [-13, 0], [22, 35]];
export const BEARINGS: readonly Zone[] = [[0, 130], [0, 21], [20, 41], [40, 61]];
export const WHEELS: readonly Zone[] = [[0, 130], [0, 21], [-35, -14]];
/** Juego admitido en el cojinete y apriete admitido en la rueda (micras). */
export const PLAY: Zone = [5, 60];
export const GRIP: Zone = [1, 40];
export type Fit = { shaft: number; bearing: number; wheel: number };
/** Juego mínimo y máximo entre un agujero y un eje; negativo es apriete. */
export const playOf = (hole: Zone, shaft: Zone): Zone => [hole[0] - shaft[1], hole[1] - shaft[0]];
const spins = (p: Zone) => p[0] >= PLAY[0] && p[1] <= PLAY[1];
const grips = (p: Zone) => -p[1] >= GRIP[0] && -p[0] <= GRIP[1];
const sg = (v: number) => (v > 0 ? `+${v}` : v < 0 ? `−${-v}` : "0");
const zone = (z: Zone) => `${sg(z[0])}; ${sg(z[1])}`;

export function checkFit(f: Fit) {
  const b = playOf(BEARINGS[f.bearing], SHAFTS[f.shaft]);
  const w = playOf(WHEELS[f.wheel], SHAFTS[f.shaft]);
  if (b[1] <= 0) return { ok: false, message: "El eje es siempre mayor que el agujero del cojinete: se agarra y no gira." };
  if (b[0] < PLAY[0]) return { ok: false, message: b[0] < 0 ? `En el cojinete, unas parejas quedan con juego y otras con ${-b[0]} µm de apriete. Algunas no girarían.` : `En el cojinete, el juego puede quedarse en ${b[0]} µm. Sin sitio para el aceite, el eje se agarrota.` };
  if (b[1] > PLAY[1]) return { ok: false, message: `En el cojinete, el juego puede llegar a ${b[1]} µm. El eje baila y vibra.` };
  if (w[1] >= 0) return { ok: false, message: w[0] >= 0 ? "El agujero de la rueda es mayor que el eje o igual: la rueda patina." : `En la rueda, algunas parejas quedan con ${w[1]} µm de juego y patinan. Hace falta apriete en todas.` };
  if (-w[0] > GRIP[1]) return { ok: false, message: `El apriete de la rueda puede llegar a ${-w[0]} µm. Al meter el eje a presión, la rueda se raja.` };
  return { ok: true, message: `El eje gira con un juego de ${b[0]} a ${b[1]} µm, y la rueda aprieta entre ${-w[1]} y ${-w[0]} µm. Vale cualquier pareja de piezas.` };
}

type State = Fit & { checked: boolean };
const INITIAL: State = { shaft: 0, bearing: 0, wheel: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { shaft: index(s.shaft, 3, 0), bearing: index(s.bearing, 4, 0), wheel: index(s.wheel, 3, 0), checked: s.checked === true };
};

function ToleranceScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Un eje de 20 milímetros con más o menos 0,1 de tolerancia" : "Una pieza de 20,05 vale y una de 20,15 no"}>
      {() => (
        <>
          <path d="M50,150 H430" stroke={TPAL.ink} strokeWidth={2.2} />
          <rect x={150} y={126} width={180} height={48} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={2.4} />
          <path d="M240,120 V180" stroke={TPAL.ink} strokeWidth={2} />
          {[["19,9", 150], ["20", 240], ["20,1", 330]].map(([t, x]) => (
            <T key={t} x={Number(x)} y={202} size={17} bold>
              {String(t)}
            </T>
          ))}
          <T x={240} y={232} size={16} bold color={TPAL.ok}>
            medidas válidas, en mm
          </T>
          {beat >= 1 && (
            <g>
              <circle cx={285} cy={150} r={9} fill={TPAL.ok} />
              <T x={285} y={106} size={16} bold color={TPAL.ok}>
                20,05
              </T>
              <circle cx={375} cy={150} r={9} fill={TPAL.warn} />
              <T x={378} y={106} size={16} bold color={TPAL.warn}>
                20,15
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

/** Eje dentro de un agujero, con el juego (positivo) o el apriete (negativo) ampliado. */
function Pair({ x, y, gap, k = 1 }: { x: number; y: number; gap: number; k?: number }) {
  const hole = 26 * k;
  const r = hole - gap;
  return (
    <g pointerEvents="none">
      <path d={`M${x - 42 * k},${y - hole - 20 * k} h${84 * k} v${20 * k} h${-84 * k} Z M${x - 42 * k},${y + hole} h${84 * k} v${20 * k} h${-84 * k} Z`} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2} />
      <rect x={q(x - 62 * k)} y={q(y - r)} width={q(124 * k)} height={q(2 * r)} rx={3} fill={gap < 0 ? TPAL.warnSoft : TPAL.steelMid} fillOpacity={0.85} stroke={gap < 0 ? TPAL.warn : TPAL.steelStroke} strokeWidth={2} />
      <path d={`M${x - 70 * k},${y} H${x + 70 * k}`} stroke={TPAL.muted} strokeWidth={1.2} strokeDasharray="10 3 2 3" />
    </g>
  );
}

function FitsScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Con juego: el eje es menor que el agujero y gira" : "Con apriete: el eje es mayor que el agujero y queda fijo"}>
      {() => (
        <>
          <Pair x={beat === 0 ? 240 : 126} y={136} gap={8} />
          <T x={beat === 0 ? 240 : 126} y={226} size={18} bold color={TPAL.blueprint}>
            con juego
          </T>
          <T x={beat === 0 ? 240 : 126} y={250} size={15} color={TPAL.muted}>
            el eje gira
          </T>
          {beat >= 1 && (
            <g>
              <Pair x={354} y={136} gap={-6} />
              <T x={354} y={226} size={18} bold color={TPAL.warn}>
                con apriete
              </T>
              <T x={354} y={250} size={15} color={TPAL.muted}>
                queda fijo
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function ExtremesScene({ beat }: { beat: number }) {
  const Y = (v: number) => 160 - v * 3;
  return (
    <Lienzo label={beat === 0 ? "Juego mínimo: agujero más pequeño con eje más grande, 10 micras" : "Juego máximo: agujero más grande con eje más pequeño, 54 micras"}>
      {() => (
        <>
          <path d={`M60,${Y(0)} H430`} stroke={TPAL.ink} strokeWidth={2} />
          <T x={52} y={Y(0) + 5} size={15} anchor="end">
            0
          </T>
          <rect x={90} y={Y(25)} width={100} height={75} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2.4} />
          <T x={140} y={Y(12) + 4} size={17} bold color={TPAL.blueprint}>
            agujero
          </T>
          <T x={82} y={Y(25) + 5} size={15} bold color={TPAL.blueprint} anchor="end">
            +25
          </T>
          <rect x={210} y={Y(-10)} width={100} height={57} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={2.4} />
          <T x={260} y={Y(-20) + 4} size={17} bold color={TPAL.accent}>
            eje
          </T>
          <T x={202} y={Y(-10) + 5} size={15} bold color={TPAL.accent} anchor="end">
            −10
          </T>
          <T x={202} y={Y(-29) + 5} size={15} bold color={TPAL.accent} anchor="end">
            −29
          </T>
          <path d={beat === 0 ? `M340,${Y(0)} V${Y(-10)} M332,${Y(0)} h16 M332,${Y(-10)} h16` : `M340,${Y(25)} V${Y(-29)} M332,${Y(25)} h16 M332,${Y(-29)} h16`} stroke={beat === 0 ? TPAL.ok : TPAL.warn} strokeWidth={2.8} />
          <T x={356} y={beat === 0 ? Y(-5) + 6 : Y(8)} size={17} bold color={beat === 0 ? TPAL.ok : TPAL.warn} anchor="start">
            {beat === 0 ? "10 µm" : "54 µm"}
          </T>
        </>
      )}
    </Lienzo>
  );
}

function FitScene({ state, onChange }: { state: State; onChange: (f: Fit) => void }) {
  const tested = state.checked;
  const f: Fit = { shaft: state.shaft, bearing: state.bearing, wheel: state.wheel };
  const res = checkFit(f);
  const s = SHAFTS[f.shaft];
  const b = playOf(BEARINGS[f.bearing], s);
  const w = playOf(WHEELS[f.wheel], s);
  const Y = (v: number) => q(138 - v * 0.82);
  const block = (x: number, z: Zone, title: string, fill: string, stroke: string) => (
    <g pointerEvents="none">
      <rect x={x} y={Y(z[1])} width={58} height={q((z[1] - z[0]) * 0.82)} fill={fill} stroke={stroke} strokeWidth={2} />
      <T x={x + 29} y={192} size={12} bold color={stroke}>
        {title}
      </T>
    </g>
  );
  const gapOf = (p: Zone) => (p[0] >= 0 ? 4 : p[1] <= 0 ? -4 : 0);
  const word = (p: Zone) => (p[0] >= 0 ? `juego ${p[0]} a ${p[1]}` : p[1] <= 0 ? `apriete ${-p[1]} a ${-p[0]}` : "según la pareja");
  return (
    <Lienzo label={`Eje ${zone(s)}; cojinete ${zone(BEARINGS[f.bearing])}; rueda ${zone(WHEELS[f.wheel])}, en micras`}>
      {() => (
        <>
          <path d={`M30,${Y(0)} H234`} stroke={TPAL.ink} strokeWidth={1.8} />
          <T x={26} y={Y(0) + 4} size={11.5} bold anchor="end">
            20
          </T>
          {block(34, BEARINGS[f.bearing], "cojinete", TPAL.blueprintSoft, TPAL.blueprint)}
          {block(104, s, "eje", TPAL.accentSoft, TPAL.accent)}
          {block(174, WHEELS[f.wheel], "rueda", TPAL.okSoft, TPAL.ok)}
          <path d="M22,238 H222" stroke={TPAL.accent} strokeWidth={14} strokeLinecap="round" />
          {[
            { x: 63, p: b, c: TPAL.blueprint, bg: TPAL.blueprintSoft },
            { x: 181, p: w, c: TPAL.ok, bg: TPAL.okSoft },
          ].map(({ x, p, c, bg }) => {
            const g = tested ? gapOf(p) : 2;
            return <path key={x} d={`M${x - 20},${231 - g} v-18 h40 v18 Z M${x - 20},${245 + g} v18 h40 v-18 Z`} fill={bg} fillOpacity={0.9} stroke={c} strokeWidth={1.8} />;
          })}
          {tested && spins(b) && <Turn cx={122} cy={238} r={20} from={-60} to={210} color={TPAL.ink} />}
          {tested && <Badge x={122} y={298} text={res.ok ? "gira y no patina" : !spins(b) ? "falla el cojinete" : "falla la rueda"} tone={res.ok ? "ok" : "warn"} />}

          <Fila x={246} w={222} y={26} title="Eje; micras sobre 20 mm" options={SHAFTS.map(zone)} active={f.shaft} name="eje" onPick={(shaft) => onChange({ ...f, shaft })} />
          <Fila x={246} w={222} y={76} title="Agujero del cojinete" options={BEARINGS.map(zone)} active={f.bearing} name="cojinete" onPick={(bearing) => onChange({ ...f, bearing })} />
          <Fila x={246} w={222} y={126} title="Agujero de la rueda" options={WHEELS.map(zone)} active={f.wheel} name="rueda" onPick={(wheel) => onChange({ ...f, wheel })} />
          <Caption x={246} y={184} text="Cojinete; juego de 5 a 60" />
          <SpecRow x={246} y={190} w={222} label="gira siempre" value={tested ? word(b) : "sin probar"} status={mark(tested, spins(b))} />
          <Caption x={246} y={236} text="Rueda; apriete de 1 a 40" />
          <SpecRow x={246} y={242} w={222} label="nunca patina" value={tested ? word(w) : "sin probar"} status={mark(tested, grips(w))} />
        </>
      )}
    </Lienzo>
  );
}

export default function L10Ajustes() {
  const [state, setState] = useNotebookState("tec4-10", INITIAL, validate);
  const result = state.checked ? checkFit(state) : null;
  const pages: NotebookPage[] = [
    { title: "Nada sale exacto", beats: 2, tutor: { say: ["Pide solo la precisión que la pieza necesita. Cada décima de menos se paga."], doubts: [{ id: "medir", label: "¿Con qué se comprueba?", message: "Un pie de rey aprecia centésimas en el mejor caso. Para micras hace falta un micrómetro o un reloj comparador." }] } },
    { title: "Juego o apriete", beats: 2, tutor: { say: ["En el dibujo, las diferencias están muy ampliadas. En la realidad son menores que un pelo."], doubts: [{ id: "montar", label: "¿Cómo se mete un eje más grande?", message: "A presión, o calentando la rueda para que se dilate. Al enfriarse, aprieta el eje." }] } },
    { title: "El peor de los casos", beats: 2, tutor: { say: ["Una micra, µm, es la milésima parte de un milímetro."] } },
    { title: "Un eje, dos ajustes", done: result?.ok === true, tutor: { say: ["El mismo eje entra en los dos agujeros. Si lo cambias, cambian los dos ajustes."], doubts: [{ id: "pista", label: "Dame una pista", message: "Compara los bordes de las cajas. La del cojinete tiene que quedar toda por encima de la del eje, y la de la rueda, toda por debajo." }] } },
  ];
  return (
    <Notebook lessonId="tec4-10" title="Tolerancias y ajustes" level="Tecnología; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; tolerancia"
              title="Nada sale exacto"
              beat={beat}
              steps={[
                <div key="a">
                  <p>La <strong>tolerancia</strong> es lo que puede variar una medida. En un eje de 20&nbsp;±&nbsp;0,1&nbsp;mm:</p>
                  <Formula tex={String.raw`20{,}1 - 19{,}9 = 0{,}2\ \text{mm}`} />
                </div>,
                <p key="b">Toda pieza dentro de esos límites vale. Si se reduce la tolerancia, la pieza sale más cara.</p>,
              ]}
            >
              <ToleranceScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; ajustes"
              title="Juego o apriete"
              beat={beat}
              steps={[
                <p key="a">En un ajuste <strong>con juego</strong>, el eje es menor que el agujero. Sirve para que gire.</p>,
                <p key="b">En un ajuste <strong>con apriete</strong>, el eje es mayor. Se monta a presión y sirve para fijar.</p>,
              ]}
            >
              <FitsScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; límites"
              title="El peor de los casos"
              beat={beat}
              steps={[
                <div key="a">
                  <p>El <strong>juego mínimo</strong> sale con el agujero más pequeño y el eje más grande:</p>
                  <Formula tex={String.raw`0 - (-10) = 10\ \mu\text{m}`} />
                </div>,
                <div key="b">
                  <p>El <strong>juego máximo</strong>, con el agujero más grande y el eje más pequeño:</p>
                  <Formula tex={String.raw`25 - (-29) = 54\ \mu\text{m}`} />
                  <Note tone="blue">Si los dos sirven, sirve cualquier pareja.</Note>
                </div>,
              ]}
            >
              <ExtremesScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="girar y sujetar"
            title="Un eje, dos ajustes"
            lead="El eje de un carro gira en el cojinete y lleva una rueda fija a presión. Consigue los dos ajustes con el mismo eje."
            hint="Cada ficha dice la medida mínima y la máxima, en micras por encima o por debajo de 20 mm."
            action="Montar el carro"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <FitScene state={state} onChange={(f) => setState({ ...f, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
