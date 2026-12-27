"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { ChallengeSheet, Lienzo, T, TheorySheet, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Fila, mark } from "./fila";

/** Tecnología 4.º ESO · 02 Materiales y fabricación · 6. Diseño para impresión 3D. */

export const WALLS = [0.4, 1.2, 2.4] as const;
export const GAPS = [0, 0.3, 0.8] as const;
export const LAYERS = [0.1, 0.2, 0.3] as const;
export const MAX_TIME = 90;
const SUPPORT_TIME = 40;
/** Percha en dos piezas: brazo recto o con chaflán, soportes, pared, holgura del encaje y capa. */
export type Print = { bevel: boolean; support: boolean; wall: number; gap: number; layer: number };
export const timeOf = (p: Print) => Math.round([30, 60, 100][p.wall] * [2, 1, 0.7][p.layer]) + (p.support ? SUPPORT_TIME : 0);
const holds = (p: Print) => p.bevel || p.support;

export function checkPrint(p: Print) {
  if (!holds(p)) return { ok: false, message: "El brazo sale en horizontal y sus primeras capas no se apoyan en nada: el plástico se descuelga." };
  if (p.wall === 0) return { ok: false, message: "La pared de 0,4 mm es de una sola pasada de boquilla y se rompe al colgar la mochila." };
  if (p.gap === 0) return { ok: false, message: "La espiga mide lo mismo que la ranura. El plástico se ensancha un poco al imprimir y no entra." };
  if (p.gap === 2) return { ok: false, message: "Con 0,8 mm de holgura la espiga baila en la ranura y la percha se suelta." };
  if (timeOf(p) > MAX_TIME) return { ok: false, message: `Sirve, pero tarda ${timeOf(p)} min y el límite es ${MAX_TIME}. ${p.support && p.bevel ? "Con el chaflán, los soportes sobran." : p.support ? "Los soportes añaden 40 min." : "Una capa más gruesa o una pared más fina ahorran tiempo."}` };
  return { ok: true, message: `Las dos piezas salen en ${timeOf(p)} min, encajan a mano y aguantan la mochila.` };
}

type State = Print & { checked: boolean };
const INITIAL: State = { bevel: false, support: false, wall: 0, gap: 0, layer: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { bevel: s.bevel === true, support: s.support === true, wall: index(s.wall, 3, 0), gap: index(s.gap, 3, 0), layer: index(s.layer, 3, 1), checked: s.checked === true };
};

const Bed = ({ x, y, w }: { x: number; y: number; w: number }) => <rect x={x} y={y} width={w} height={8} rx={2} fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={1.4} />;

/** Columna con un brazo a la derecha; (x, y) es la esquina inferior izquierda. */
function Arm({ x, y, k = 1, bevel, support, sag = false, wall = 18 }: { x: number; y: number; k?: number; bevel: boolean; support: boolean; sag?: boolean; wall?: number }) {
  const [h, reach, thick] = [118 * k, 84 * k, 18 * k];
  const top = y - h;
  const under = top + thick;
  const slope = reach - 4 * k;
  const d = sag
    ? `M${x},${y} V${top} H${q(x + wall + 24 * k)} Q${q(x + wall + 66 * k)},${top} ${q(x + wall + 76 * k)},${q(top + 46 * k)} L${q(x + wall + 62 * k)},${q(top + 52 * k)} Q${q(x + wall + 50 * k)},${under} ${x + wall},${under} V${y} Z`
    : `M${x},${y} V${top} H${q(x + wall + reach)} V${under} ${bevel ? `L${x + wall},${q(under + slope)}` : `H${x + wall}`} V${y} Z`;
  return (
    <g pointerEvents="none">
      {support && Array.from({ length: 6 }, (_, i) => {
        const sx = x + wall + (10 + i * 14) * k;
        const from = bevel ? under + slope * (1 - (sx - x - wall) / reach) : under;
        return <path key={i} d={`M${q(sx)},${q(from + 2)} V${y}`} stroke={TPAL.copperMid} strokeWidth={2.4} strokeDasharray="5 2" />;
      })}
      <path d={d} fill={sag ? TPAL.warnSoft : "#bfdbfe"} stroke={sag ? TPAL.warn : TPAL.blueprint} strokeWidth={2.2} strokeLinejoin="round" />
    </g>
  );
}

function OverhangScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Un brazo horizontal se descuelga porque no se apoya en nada" : "Con soportes o con un chaflán de 45 grados sale bien"}>
      {() =>
        beat === 0 ? (
          <>
            <Bed x={130} y={222} w={220} />
            <Arm x={170} y={222} k={1.2} bevel={false} support={false} sag wall={22} />
            <T x={240} y={264} size={17} bold color={TPAL.warn}>
              se descuelga
            </T>
          </>
        ) : (
          <>
            <Bed x={40} y={200} w={180} />
            <Arm x={70} y={200} bevel={false} support />
            <T x={130} y={240} size={17} bold color={TPAL.copperMid}>
              con soportes
            </T>
            <T x={130} y={264} size={15} color={TPAL.muted}>
              más tiempo y plástico
            </T>
            <Bed x={260} y={200} w={180} />
            <Arm x={290} y={200} bevel support={false} />
            <T x={350} y={240} size={17} bold color={TPAL.ok}>
              con chaflán
            </T>
            <T x={350} y={264} size={15} color={TPAL.muted}>
              se sostiene solo
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

/** Espiga dentro de una ranura con holgura `g` en px a cada lado. */
function Joint({ x, y, g, k = 1 }: { x: number; y: number; g: number; k?: number }) {
  const s = 24 * k;
  return (
    <g pointerEvents="none">
      <path d={`M${x - 62 * k},${y} H${x - s} V${y + 44 * k} H${x + s} V${y} H${x + 62 * k} V${y + 66 * k} H${x - 62 * k} Z`} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2.2} strokeLinejoin="round" />
      <path d={`M${x - 46 * k},${y - 40 * k} H${x + 46 * k} V${y - 8 * k} H${q(x + s - g)} V${y + 34 * k} H${q(x - s + g)} V${y - 8 * k} H${x - 46 * k} Z`} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={2.2} strokeLinejoin="round" />
    </g>
  );
}

function GapScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Una espiga en su ranura, con holgura a los lados" : "Con 0,3 milímetros de holgura la espiga entra a mano"}>
      {() => (
        <>
          <Joint x={240} y={130} g={7} k={1.4} />
          <T x={240} y={102} size={16} bold color={TPAL.accent}>
            espiga
          </T>
          <T x={240} y={214} size={16} bold color={TPAL.blueprint}>
            ranura
          </T>
          {beat >= 1 && (
            <T x={240} y={258} size={18} bold color={TPAL.ok}>
              holgura; 0,2 a 0,4 mm
            </T>
          )}
        </>
      )}
    </Lienzo>
  );
}

function LayersScene({ beat }: { beat: number }) {
  const pile = (x: number, count: number, title: string, sub: string, c: string) => (
    <g>
      {Array.from({ length: count }, (_, i) => (
        <rect key={i} x={x - 55} y={q(200 - ((i + 1) * 120) / count)} width={110} height={q(120 / count)} rx={3} fill="#bfdbfe" stroke={TPAL.blueprint} strokeWidth={1.6} />
      ))}
      <Bed x={x - 75} y={200} w={150} />
      <T x={x} y={236} size={17} bold>
        {title}
      </T>
      <T x={x} y={260} size={16} bold color={c}>
        {sub}
      </T>
    </g>
  );
  return (
    <Lienzo label={beat === 0 ? "Pieza de 30 milímetros con capas de 0,2: 150 capas" : "Con capas de 0,3 son 100 capas y tarda menos"}>
      {() => (
        <>
          {pile(beat === 0 ? 240 : 130, 12, "capa de 0,2 mm", "150 capas", TPAL.blueprint)}
          {beat >= 1 && pile(350, 8, "capa de 0,3 mm", "100 capas", TPAL.ok)}
        </>
      )}
    </Lienzo>
  );
}

function PrintScene({ state, onChange }: { state: State; onChange: (p: Print) => void }) {
  const tested = state.checked;
  const p: Print = { bevel: state.bevel, support: state.support, wall: state.wall, gap: state.gap, layer: state.layer };
  const res = checkPrint(p);
  const time = timeOf(p);
  const sag = tested && !holds(p);
  const snap = tested && holds(p) && p.wall === 0;
  return (
    <Lienzo label={`Percha con brazo ${p.bevel ? "con chaflán" : "recto"}, ${p.support ? "con" : "sin"} soportes, pared de ${n(WALLS[p.wall])} mm y holgura de ${n(GAPS[p.gap])} mm`}>
      {() => (
        <>
          <Caption x={12} y={20} text="Brazo en la impresora" />
          <Bed x={40} y={150} w={164} />
          <Arm x={66} y={150} bevel={p.bevel} support={p.support} sag={sag} wall={[8, 15, 24][p.wall]} />
          {snap && <path d={`M54,${p.bevel ? 138 : 104} l10,5 l6,-8 l12,6`} fill="none" stroke={TPAL.warn} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />}
          <Caption x={12} y={180} text="Encaje de las dos piezas" />
          <Joint x={122} y={222} g={[-1, 4, 11][p.gap]} k={0.8} />
          {tested && <Badge x={122} y={300} text={res.ok ? "percha terminada" : sag ? "brazo descolgado" : snap ? "pared rota" : p.gap !== 1 ? (p.gap ? "encaje flojo" : "no entra") : "tarda demasiado"} tone={res.ok ? "ok" : "warn"} />}

          <Fila y={22} title="Brazo" options={["recto", "con chaflán"]} active={p.bevel ? 1 : 0} name="brazo" onPick={(v) => onChange({ ...p, bevel: v === 1 })} />
          <Fila y={66} title="Soportes" options={["sin soportes", "con soportes"]} active={p.support ? 1 : 0} name="soportes" onPick={(v) => onChange({ ...p, support: v === 1 })} />
          <Fila y={110} title="Grosor de pared" options={WALLS.map((v) => `${n(v)} mm`)} active={p.wall} name="pared" onPick={(wall) => onChange({ ...p, wall })} />
          <Fila y={154} title="Holgura del encaje" options={GAPS.map((v) => `${n(v)} mm`)} active={p.gap} name="holgura" onPick={(gap) => onChange({ ...p, gap })} />
          <Fila y={198} title="Altura de capa" options={LAYERS.map((v) => `${n(v)} mm`)} active={p.layer} name="capa" onPick={(layer) => onChange({ ...p, layer })} />
          <SpecRow x={256} y={236} w={208} label="sale entera y aguanta" value={!tested ? "sin probar" : holds(p) && p.wall > 0 ? "sí" : "no"} status={mark(tested, holds(p) && p.wall > 0)} />
          <SpecRow x={256} y={261} w={208} label="encaja" value={!tested ? "sin probar" : p.gap === 1 ? "sí" : "no"} status={mark(tested, p.gap === 1)} />
          <SpecRow x={256} y={286} w={208} label={`tiempo ≤ ${MAX_TIME} min`} value={tested ? `${time} min` : "sin probar"} status={mark(tested, time <= MAX_TIME)} />
        </>
      )}
    </Lienzo>
  );
}

export default function L12Impresion() {
  const [state, setState] = useNotebookState("tec4-12", INITIAL, validate);
  const result = state.checked ? checkPrint(state) : null;
  const pages: NotebookPage[] = [
    { title: "Que no quede en el aire", beats: 2, tutor: { say: ["Cada capa se apoya en la de abajo. Piensa qué hay debajo de cada saliente."], doubts: [{ id: "girar", label: "¿Y si giro la pieza?", message: "Es otra buena solución. Tumbada, muchas piezas dejan de tener partes en el aire." }] } },
    { title: "Que encaje", beats: 2, tutor: { say: ["Imprime primero solo el encaje. Es pequeño y sabrás la holgura en unos minutos."], doubts: [{ id: "laser", label: "¿Pasa lo mismo con el láser?", message: "Al revés: el rayo quema una línea de material y las piezas quedan un poco más pequeñas. Hay que compensarlo en el dibujo." }] } },
    { title: "Que no tarde de más", beats: 2, tutor: { say: ["Capa fina para ver bien el detalle; capa gruesa para probar rápido."], doubts: [{ id: "tecnica", label: "¿Cuándo conviene otra técnica?", message: "Para paneles planos, el corte láser. Para metal con mucha precisión, la fresadora CNC. La impresión 3D gana en formas complicadas y en piezas sueltas." }] } },
    { title: "Imprime una percha", done: result?.ok === true, tutor: { say: ["Un prototipo no tiene que ser perfecto. Tiene que responder a una pregunta."], doubts: [{ id: "pista", label: "Dame una pista", message: "Cambiar el diseño suele salir más barato que añadir soportes. Mira qué forma de brazo se sostiene sola." }] } },
  ];
  return (
    <Notebook lessonId="tec4-12" title="Diseñar para imprimir en 3D" level="Tecnología; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; voladizos"
              title="Que no quede en el aire"
              beat={beat}
              steps={[
                <p key="a">Un <strong>voladizo</strong> es una parte que sale hacia fuera sin nada debajo. Si es casi horizontal, el plástico se descuelga.</p>,
                <p key="b">Se arregla con <strong>soportes</strong>, que luego se quitan, o con un <strong>chaflán</strong> de 45° que se sostiene solo.</p>,
              ]}
            >
              <OverhangScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; holgura"
              title="Que encaje"
              beat={beat}
              steps={[
                <p key="a">Dos piezas dibujadas a la misma medida no entran. El plástico se ensancha un poco al salir de la boquilla.</p>,
                <p key="b">Se deja una <strong>holgura</strong> de unas décimas. Con más, el encaje baila.</p>,
              ]}
            >
              <GapScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; tiempo"
              title="Que no tarde de más"
              beat={beat}
              steps={[
                <div key="a">
                  <p>El tiempo depende sobre todo del número de capas. Para 30&nbsp;mm de altura:</p>
                  <Formula tex={String.raw`\dfrac{30}{0{,}2} = 150\ \text{capas}`} />
                </div>,
                <div key="b">
                  <p>Con capas más gruesas hay menos, y la superficie queda más basta:</p>
                  <Formula tex={String.raw`\dfrac{30}{0{,}3} = 100\ \text{capas}`} />
                  <Note tone="blue">Las paredes gruesas y los soportes también suman tiempo.</Note>
                </div>,
              ]}
            >
              <LayersScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="diseño para fabricar"
            title="Imprime una percha"
            lead={<>Diseña una percha de dos piezas que salga bien, encaje, aguante una mochila y se imprima en {MAX_TIME}&nbsp;min o menos.</>}
            hint="Elige la forma del brazo y los ajustes de impresión."
            action="Imprimir y colgar"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <PrintScene state={state} onChange={(p) => setState({ ...p, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
