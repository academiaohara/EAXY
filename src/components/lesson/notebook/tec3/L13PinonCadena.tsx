"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, DimLine, TPAL, useLiveClock } from "../tec1/dibujo-tec";
import { Gear } from "../tec1/mecanismos";
import { ChallengeSheet, Chip, Lienzo, T, TheorySheet, Turn, index } from "./hoja";
import { Chain } from "./mecanica";
import { Caption, SpecRow, n } from "./piezas";

/** Tecnología 3.º ESO · 03 Mecanismos y máquinas · 1. Piñón y cadena. */

/** Paso de la cadena y distancia entre ejes, en mm. */
export const PITCH = 12.7;
export const CENTER = 400;
export const MOTOR = 120;
export const SMALL = [11, 13, 16] as const;
export const BIG = [33, 38, 44] as const;
export const LINKS = [84, 86, 88, 90, 92, 94] as const;
export const RPM_MIN = 35;
export const RPM_MAX = 45;

export type Drive = { small: number; big: number; links: number };

export const outRpm = (d: Drive) => Math.round(((MOTOR * SMALL[d.small]) / BIG[d.big]) * 10) / 10;
/** Eslabones que piden las dos ruedas: dos tramos rectos, media vuelta en cada una y la corrección por ser distintas. */
export function neededLinks(d: Drive) {
  const a = SMALL[d.small];
  const b = BIG[d.big];
  return Math.round(((2 * CENTER) / PITCH + (a + b) / 2 + (((b - a) / (2 * Math.PI)) ** 2 * PITCH) / CENTER) * 10) / 10;
}
export type Fit = "corta" | "floja" | "bien";
export function chainFit(d: Drive): Fit {
  const spare = LINKS[d.links] - neededLinks(d);
  return spare < 0 ? "corta" : spare >= 2 ? "floja" : "bien";
}

export function checkDrive(d: Drive) {
  const need = n(neededLinks(d), 1);
  const have = LINKS[d.links];
  const fit = chainFit(d);
  if (fit === "corta") return { ok: false, message: `La cadena de ${have} eslabones no cierra: estas ruedas piden al menos ${need}.` };
  if (fit === "floja") return { ok: false, message: `La cadena de ${have} eslabones cuelga y salta de los dientes: con ${need} era suficiente y sobran 2 o más.` };
  const rpm = outRpm(d);
  if (rpm > RPM_MAX) return { ok: false, message: `La cadena ajusta, pero la cinta gira a ${n(rpm, 1)} rpm y el máximo es ${RPM_MAX}. Hace falta más reducción.` };
  if (rpm < RPM_MIN) return { ok: false, message: `La cadena ajusta, pero la cinta gira a ${n(rpm, 1)} rpm y el mínimo es ${RPM_MIN}. Reduce menos.` };
  return { ok: true, message: `La cinta gira a ${n(rpm, 1)} rpm en el mismo sentido que el motor, con ${have} eslabones bien ajustados.` };
}

type State = Drive & { checked: boolean };
const INITIAL: State = { small: 2, big: 0, links: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { small: index(s.small, 3, 2), big: index(s.big, 3, 0), links: index(s.links, LINKS.length, 0), checked: s.checked === true };
};

/** Radio primitivo en px para `z` dientes con módulo de dibujo `m`. */
const R = (z: number, m: number) => (z * m) / 2;

function RatioScene({ beat }: { beat: number }) {
  const t = useLiveClock(true, 1);
  const m = 3.3;
  const a = { x: 100, y: 146, r: R(11, m) };
  const b = { x: 330, y: 146, r: R(33, m) };
  const w = t * 1.2;
  return (
    <Lienzo label="Un piñón de 11 dientes mueve otro de 33 dientes con una cadena">
      {() => (
        <>
          <Gear cx={a.x} cy={a.y} z={11} m={m} angle={w} color={TPAL.blueprint} />
          <Gear cx={b.x} cy={b.y} z={33} m={m} angle={w / 3} color={TPAL.accent} />
          <Chain a={a} b={b} offset={w * a.r} />
          <T x={a.x} y={104} size={14} bold color={TPAL.blueprint}>
            11 dientes
          </T>
          <T x={b.x} y={72} size={14} bold color={TPAL.accent}>
            33 dientes
          </T>
          <Turn cx={a.x} cy={a.y} r={36} from={110} to={220} color={TPAL.blueprint} />
          <Turn cx={b.x} cy={b.y} r={72} from={-40} to={35} />
          {beat >= 1 && <Badge x={100} y={240} text="motor; 3 vueltas" tone="blue" />}
          {beat >= 1 && <Badge x={330} y={240} text="salida; 1 vuelta" tone="accent" />}
          {beat >= 2 && <Badge x={240} y={284} text="120 rpm entran; 40 rpm salen" tone="ok" />}
        </>
      )}
    </Lienzo>
  );
}

const ROWS = [
  { name: "Engranajes", far: "ejes juntos", slip: "no resbalan", turn: "sentido contrario" },
  { name: "Correa", far: "ejes separados", slip: "puede resbalar", turn: "mismo sentido" },
  { name: "Cadena", far: "ejes separados", slip: "no resbala", turn: "mismo sentido" },
] as const;

function CompareScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="Comparación entre engranajes, correa y cadena">
      {() =>
        ROWS.map((r, k) => {
          const y = 28 + k * 90;
          const wheel = { x: 58, y: y + 36, r: 14 };
          const other = { x: 110, y: y + 36, r: 22 };
          return (
            <g key={r.name} opacity={beat >= k ? 1 : 0.12}>
              <rect x={16} y={y} width={448} height={74} rx={8} fill="#ffffff" stroke={k === 2 ? TPAL.ok : TPAL.panelBorder} strokeWidth={1.3} />
              {k === 0 ? (
                <g>
                  <Gear cx={62} cy={y + 36} z={12} m={2.4} />
                  <Gear cx={98} cy={y + 36} z={18} m={2.4} phase={Math.PI / 18} color={TPAL.accent} />
                </g>
              ) : k === 1 ? (
                <g>
                  <circle cx={wheel.x} cy={wheel.y} r={14} fill={TPAL.steelMid} stroke={TPAL.steelStroke} />
                  <circle cx={other.x} cy={other.y} r={22} fill={TPAL.steelMid} stroke={TPAL.steelStroke} />
                  <path d={`M56,${y + 22} L106,${y + 14} M56,${y + 50} L106,${y + 58}`} stroke={TPAL.ink} strokeWidth={3} />
                </g>
              ) : (
                <g>
                  <Gear cx={wheel.x} cy={wheel.y} z={11} m={2.5} />
                  <Gear cx={other.x} cy={other.y} z={18} m={2.5} color={TPAL.accent} />
                  <Chain a={wheel} b={other} />
                </g>
              )}
              <T x={150} y={y + 42} size={15} bold anchor="start">
                {r.name}
              </T>
              <T x={452} y={y + 22} size={12.5} anchor="end" color={TPAL.muted}>
                {r.far}
              </T>
              <T x={452} y={y + 42} size={12.5} bold anchor="end" color={k === 1 ? TPAL.warn : TPAL.ok}>
                {r.slip}
              </T>
              <T x={452} y={y + 62} size={12.5} anchor="end" color={TPAL.blueprintDark}>
                {r.turn}
              </T>
            </g>
          );
        })
      }
    </Lienzo>
  );
}

function LengthScene({ beat }: { beat: number }) {
  const m = 2.5;
  const a = { x: 104, y: 120, r: R(11, m) };
  const b = { x: 340, y: 120, r: R(33, m) };
  return (
    <Lienzo label="Los eslabones de una cadena: dos tramos rectos y media vuelta en cada piñón">
      {() => (
        <>
          <Gear cx={a.x} cy={a.y} z={11} m={m} />
          <Gear cx={b.x} cy={b.y} z={33} m={m} color={TPAL.accent} />
          <Chain a={a} b={b} />
          <DimLine x1={a.x} y1={176} x2={b.x} y2={176} label="400 mm" offset={18} />
          <T x={210} y={78} size={13} bold color={TPAL.blueprint}>
            63 en los tramos rectos
          </T>
          {beat >= 1 && (
            <g>
              <T x={60} y={78} size={13} bold color={TPAL.blueprint}>
                5,5
              </T>
              <T x={412} y={126} size={13} bold color={TPAL.accent}>
                16,5
              </T>
            </g>
          )}
          {beat >= 2 && <Badge x={240} y={238} text="unos 85; se monta el siguiente par, 86" tone="ok" />}
          {beat >= 2 && (
            <T x={240} y={278} size={12} color={TPAL.muted}>
              los eslabones anchos y estrechos se alternan
            </T>
          )}
        </>
      )}
    </Lienzo>
  );
}

function TensionScene({ beat }: { beat: number }) {
  const items = [
    { y: 60, sag: 20, text: "floja; cuelga y salta", tone: "warn" as const },
    { y: 156, sag: 0, text: "tirante; se desgasta y frena", tone: "warn" as const },
    { y: 252, sag: 5, text: "ajustada; cede un poco al apretar", tone: "ok" as const },
  ];
  return (
    <Lienzo label="Tres tensiones de cadena: floja, tirante y ajustada">
      {() =>
        items.map((it, k) =>
          beat >= k ? (
            <g key={it.y}>
              <Gear cx={50} cy={it.y} z={12} m={2.6} />
              <Gear cx={210} cy={it.y} z={24} m={2.6} color={TPAL.accent} />
              <Chain a={{ x: 50, y: it.y, r: 15.6 }} b={{ x: 210, y: it.y, r: 31.2 }} sag={it.sag} color={it.tone === "ok" ? TPAL.steelStroke : TPAL.warn} />
              <Badge x={362} y={it.y} text={it.text} tone={it.tone} />
            </g>
          ) : null,
        )
      }
    </Lienzo>
  );
}

const DM = 1.7;

function DriveScene({ state, onChange }: { state: State; onChange: (d: Drive) => void }) {
  const tested = state.checked;
  const fit = chainFit(state);
  const run = tested && fit === "bien";
  const t = useLiveClock(run, 1);
  const z1 = SMALL[state.small];
  const z2 = BIG[state.big];
  const a = { x: 58, y: 110, r: R(z1, DM) };
  const b = { x: 226, y: 110, r: R(z2, DM) };
  const rpm = outRpm(state);
  const speedOk = rpm >= RPM_MIN && rpm <= RPM_MAX;
  const w = t * 2.4;
  const set = (d: Partial<Drive>) => onChange({ small: state.small, big: state.big, links: state.links, ...d });
  return (
    <Lienzo label={`Motor con piñón de ${z1} dientes, cinta con piñón de ${z2} y cadena de ${LINKS[state.links]} eslabones`}>
      {() => (
        <>
          <Gear cx={a.x} cy={a.y} z={z1} m={DM} angle={w} />
          <Gear cx={b.x} cy={b.y} z={z2} m={DM} angle={(w * z1) / z2} color={TPAL.accent} />
          <Chain a={a} b={b} sag={tested && fit === "floja" ? 18 : 0} open={tested && fit === "corta"} offset={w * a.r} color={tested && fit !== "bien" ? TPAL.warn : TPAL.steelStroke} />
          <T x={58} y={62} size={12.5} bold color={TPAL.blueprint}>
            {`motor; ${MOTOR} rpm`}
          </T>
          <T x={226} y={22} size={12.5} bold color={TPAL.accent}>
            cinta
          </T>
          {tested && <Badge x={142} y={210} text={fit === "corta" ? "la cadena no cierra" : fit === "floja" ? "cuelga y salta" : `la cinta gira a ${n(rpm, 1)} rpm`} tone={fit !== "bien" || !speedOk ? "warn" : "ok"} />}

          <Caption x={324} y={30} text="Dientes del motor" />
          {SMALL.map((z, k) => (
            <Chip key={z} x={324 + k * 47} y={36} w={43} text={String(z)} label={`piñón del motor: ${z} dientes`} active={state.small === k} onPress={() => set({ small: k })} />
          ))}
          <Caption x={324} y={82} text="Dientes de la cinta" />
          {BIG.map((z, k) => (
            <Chip key={z} x={324 + k * 47} y={88} w={43} text={String(z)} label={`piñón de la cinta: ${z} dientes`} active={state.big === k} onPress={() => set({ big: k })} />
          ))}
          <Caption x={324} y={134} text="Eslabones" />
          {LINKS.map((v, k) => (
            <Chip key={v} x={324 + (k % 3) * 47} y={140 + Math.floor(k / 3) * 29} w={43} text={String(v)} label={`cadena: ${v} eslabones`} active={state.links === k} onPress={() => set({ links: k })} />
          ))}
          <SpecRow x={20} y={240} w={220} label="cadena ajustada" value={tested ? fit : "sin probar"} status={!tested ? "pending" : fit === "bien" ? "ok" : "fail"} />
          <SpecRow x={20} y={268} w={220} label={`cinta; de ${RPM_MIN} a ${RPM_MAX} rpm`} value={run ? `${n(rpm, 1)} rpm` : tested ? "parada" : "sin probar"} status={!tested ? "pending" : run && speedOk ? "ok" : "fail"} />
          <T x={394} y={256} size={12} color={TPAL.muted}>
            {`entre ejes; ${CENTER} mm`}
          </T>
          <T x={394} y={276} size={12} color={TPAL.muted}>
            {`paso; ${n(PITCH)} mm`}
          </T>
        </>
      )}
    </Lienzo>
  );
}

export default function L13PinonCadena() {
  const [state, setState] = useNotebookState("tec3-13", INITIAL, validate);
  const result = state.checked ? checkDrive(state) : null;
  const pages: NotebookPage[] = [
    {
      title: "Un eslabón en cada diente",
      beats: 3,
      tutor: { say: ["Por los dos piñones pasan los mismos eslabones. El que tiene más dientes necesita más eslabones para dar una vuelta."], doubts: [{ id: "i", label: "¿Qué significa i = 3?", message: "Que el motor da 3 vueltas por cada vuelta de la salida." }] },
    },
    { title: "¿Engranajes, correa o cadena?", beats: 3, tutor: { say: ["Mira primero la distancia entre los ejes y después si se admite que resbale."] } },
    {
      title: "¿Cuántos eslabones hacen falta?",
      beats: 3,
      tutor: { say: ["La cadena abraza media vuelta de cada piñón y recorre dos veces la distancia entre ejes."], doubts: [{ id: "exacto", label: "¿Es exacto?", message: "Casi. Como los piñones son distintos, los tramos rectos van algo inclinados y hace falta una fracción más de eslabón. Al redondear hacia arriba queda cubierto." }] },
    },
    { title: "Ni floja ni tirante", beats: 3, tutor: { say: ["En una bicicleta, el cambio lleva un muelle que recoge la cadena sobrante."] } },
    {
      title: "Monta la cinta transportadora",
      done: result?.ok === true,
      tutor: { say: ["Elige primero los piñones que dan la velocidad y después busca la cadena."], doubts: [{ id: "pista", label: "Dame una pista", message: "La relación debe estar cerca de 3. Para la cadena, suma 63 eslabones y la mitad de los dientes de los dos piñones; después sube al siguiente número par." }] },
    },
  ];
  return (
    <Notebook lessonId="tec3-13" title="Transmisión del movimiento: piñón y cadena" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; transmisión"
              title="Un eslabón en cada diente"
              beat={beat}
              steps={[
                <p key="a">La cadena encaja en los dientes: no resbala y los dos piñones giran en el <strong>mismo sentido</strong>.</p>,
                <div key="b">
                  <p>La <strong>relación de transmisión</strong> compara los dientes de la salida con los del motor:</p>
                  <Formula tex={String.raw`i = \dfrac{z_2}{z_1} = \dfrac{33}{11} = 3`} />
                </div>,
                <div key="c">
                  <p>La salida gira tres veces más despacio:</p>
                  <Formula tex={String.raw`n_2 = \dfrac{n_1}{i} = \dfrac{120}{3} = 40\ \text{rpm}`} />
                </div>,
              ]}
            >
              <RatioScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; elegir"
              title="¿Engranajes, correa o cadena?"
              beat={beat}
              steps={[
                <p key="a">Los <strong>engranajes</strong> se tocan. Son compactos, pero invierten el giro.</p>,
                <p key="b">La <strong>correa</strong> llega lejos y es silenciosa. Con mucha carga puede resbalar.</p>,
                <p key="c">La <strong>cadena</strong> llega lejos y no resbala. A cambio, hace ruido y hay que engrasarla. La llevan bicicletas, motos y cintas transportadoras.</p>,
              ]}
            >
              <CompareScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; longitud"
              title="¿Cuántos eslabones hacen falta?"
              beat={beat}
              steps={[
                <div key="a">
                  <p>Los dos tramos rectos miden casi el doble de la distancia entre ejes. Con eslabones de 12,7 mm:</p>
                  <Formula tex={String.raw`\dfrac{2 \cdot 400}{12{,}7} \approx 63`} />
                </div>,
                <div key="b">
                  <p>Además, la cadena ocupa la mitad de los dientes de cada piñón:</p>
                  <Formula tex={String.raw`\dfrac{11 + 33}{2} = 22`} />
                </div>,
                <p key="c">Son unos 85. Una cadena normal se cierra con un número <strong>par</strong> de eslabones: se montan 86.</p>,
              ]}
            >
              <LengthScene beat={beat} />
            </TheorySheet>
          );
        if (page === 3)
          return (
            <TheorySheet
              eyebrow="Explicar; mantenimiento"
              title="Ni floja ni tirante"
              beat={beat}
              steps={[
                <p key="a">Si sobran eslabones, la cadena cuelga y puede <strong>saltar</strong> de los dientes.</p>,
                <p key="b">Si va muy tirante, carga los ejes, roza más y se desgasta antes.</p>,
                <Note key="c" tone="blue">Debe ceder un poco al apretarla con el dedo, con la máquina parada. También hay que limpiarla y engrasarla.</Note>,
              ]}
            >
              <TensionScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="transmitir"
            title="Monta la cinta transportadora"
            lead={<>El motor gira a {MOTOR} rpm. Consigue que la cinta gire entre {RPM_MIN} y {RPM_MAX} rpm con una cadena bien ajustada.</>}
            hint="Elige los dos piñones y los eslabones en el dibujo. Arrancar pone en marcha el motor."
            action="Arrancar"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <DriveScene state={state} onChange={(d) => setState({ ...d, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}

