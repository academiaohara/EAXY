"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { ChallengeSheet, Lienzo, T, TheorySheet, index } from "../tec3/hoja";
import { Caption } from "../tec3/piezas";
import { Fila } from "../tec4/fila";
import { Caja } from "./proyecto";

/** Tecnología e Ingeniería I · 01 Proyectos · 8. Documentación y presentación técnica. */

/** Masa de cada prototipo en tres pesadas (g). */
export const WEIGHTS = [
  [744, 738, 744],
  [697, 712, 709],
  [684, 692, 694],
] as const;
export const LIMIT = 700;
export const ORIGINS = [680, 0] as const;
export const VALUES = ["la más baja", "la media"] as const;
export const LINES = ["sin límite", "con límite"] as const;
export const CLAIMS = ["ninguno", "P2 y P3", "solo P3"] as const;
export type Chart = { origin: number; value: number; line: number; claim: number };
export const shown = (value: number) => WEIGHTS.map((w) => (value === 0 ? Math.min(...w) : w.reduce((a, b) => a + b, 0) / w.length));

export function checkChart(c: Chart) {
  if (c.value === 0) return { ok: false, message: "Has elegido la pesada más favorable. P2 dio 697 g una vez, pero también 712 y 709." };
  if (ORIGINS[c.origin] !== 0) return { ok: false, message: "Las barras empiezan en 680 g. P1 parece seis veces más pesado que P3 y solo pesa un 8 % más." };
  if (c.line === 0) return { ok: false, message: "Falta la línea de 700 g. Quien lea la gráfica no puede saber qué prototipo cumple." };
  if (c.claim !== 2) return { ok: false, message: c.claim === 1 ? "La media de P2 es 706 g y pasa del límite. La conclusión no sale de los datos." : "La media de P3 es 690 g y queda por debajo del límite. Sí hay uno que cumple." };
  return { ok: true, message: "Barras desde cero, media de tres pesadas, límite marcado y una conclusión que se ve en la gráfica: cumple P3, con 690 g." };
}

type State = Chart & { checked: boolean };
const INITIAL: State = { origin: 0, value: 0, line: 0, claim: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { origin: index(s.origin, 2, 0), value: index(s.value, 2, 0), line: index(s.line, 2, 0), claim: index(s.claim, 3, 1), checked: s.checked === true };
};

function DocsScene({ beat }: { beat: number }) {
  const rows = [
    ["plano", "cómo se fabrica", "cota de 120 ± 0,2 mm"],
    ["lista", "qué se compra", "8 tornillos M4"],
    ["informe", "qué se midió", "flecha de 1,2 mm con 8 kg"],
  ] as const;
  return (
    <Lienzo label={beat === 0 ? "Tres documentos de la memoria y para qué sirven" : "Un ejemplo de dato en cada documento"}>
      {() => (
        <>
          {rows.map(([a, b, c], k) => (
            <g key={a}>
              <path d={`M30,${20 + k * 98} h70 l20,20 v58 h-90 Z`} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={2.2} strokeLinejoin="round" />
              <path d={`M100,${20 + k * 98} v20 h20`} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2.2} strokeLinejoin="round" />
              <T x={75} y={72 + k * 98} size={18} bold color={TPAL.blueprint}>
                {a}
              </T>
              <T x={146} y={beat === 0 ? 66 + k * 98 : 50 + k * 98} size={19} bold anchor="start">
                {b}
              </T>
              {beat >= 1 && (
                <T x={146} y={80 + k * 98} size={18} anchor="start" color={TPAL.accent}>
                  {c}
                </T>
              )}
            </g>
          ))}
        </>
      )}
    </Lienzo>
  );
}

function PartsScene({ beat }: { beat: number }) {
  const rows = [
    ["perfil", "2", "6,50", "13,00"],
    ["tornillo", "8", "0,10", "0,80"],
    ["goma", "4", "0,40", "1,60"],
  ] as const;
  const xs = [36, 214, 318, 446];
  return (
    <Lienzo label={beat === 0 ? "Lista de materiales con cantidad y precio por unidad" : "Lista de materiales con el total: 15,40 €"}>
      {() => (
        <>
          <rect x={20} y={28} width={440} height={42} fill={TPAL.blueprintSoft} />
          {["pieza", "cantidad", "precio (€)", "total (€)"].slice(0, beat === 0 ? 3 : 4).map((h, k) => (
            <T key={h} x={xs[k]} y={55} size={16.5} bold color={TPAL.blueprint} anchor={k ? "end" : "start"}>
              {h}
            </T>
          ))}
          {rows.map((r, k) => (
            <g key={r[0]}>
              <path d={`M20,${70 + k * 52} H460`} stroke={TPAL.panelBorder} strokeWidth={1.4} />
              {r.slice(0, beat === 0 ? 3 : 4).map((v, c) => (
                <T key={c} x={xs[c]} y={103 + k * 52} size={19} bold={c === 0 || c === 3} anchor={c ? "end" : "start"}>
                  {v}
                </T>
              ))}
            </g>
          ))}
          <path d="M20,226 H460" stroke={TPAL.ink} strokeWidth={2} />
          {beat >= 1 && (
            <T x={446} y={262} size={22} bold anchor="end" color={TPAL.ok}>
              15,40 €
            </T>
          )}
        </>
      )}
    </Lienzo>
  );
}

function TalkScene({ beat }: { beat: number }) {
  const parts = ["problema", "requisitos", "solución", "resultados", "conclusión"];
  return (
    <Lienzo label={beat === 0 ? "Cinco partes de una presentación de cinco minutos" : "La conclusión se apoya en los resultados y se citan las fuentes"}>
      {() => (
        <>
          {parts.map((p, k) => (
            <g key={p}>
              <circle cx={56} cy={34 + k * 52} r={17} fill={TPAL.blueprint} />
              <T x={56} y={40 + k * 52} size={18} bold color="#ffffff">
                {String(k + 1)}
              </T>
              <T x={90} y={41 + k * 52} size={20} bold anchor="start">
                {p}
              </T>
            </g>
          ))}
          {beat >= 1 && (
            <g>
              <path d="M206,186 H262 V238 H212" fill="none" stroke={TPAL.ok} strokeWidth={2.6} />
              <Flecha x1={228} y1={238} x2={204} y2={238} color={TPAL.ok} width={2.6} />
              <Caja x={282} y={178} w={184} h={66} text="sale de los datos" sub="qué cumple y qué no" tone="ok" size={18} />
              <Caja x={282} y={18} w={184} h={66} text="fuentes citadas" sub="autor, título y fecha" tone="accent" size={18} />
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function ChartScene({ state, onChange }: { state: State; onChange: (c: Chart) => void }) {
  const { checked } = state;
  const c: Chart = { origin: state.origin, value: state.value, line: state.line, claim: state.claim };
  const ok = checked && checkChart(c).ok;
  const from = ORIGINS[c.origin];
  const top = from === 0 ? 850 : 750;
  const y0 = 222;
  const h = 160;
  const Y = (v: number) => q(y0 - ((v - from) / (top - from)) * h);
  const ticks = from === 0 ? [0, 200, 400, 600, 800] : [680, 700, 720, 740];
  return (
    <Lienzo label={`Gráfica de masas desde ${from} g con ${VALUES[c.value]}, ${LINES[c.line]}; conclusión: cumple ${CLAIMS[c.claim]}`}>
      {() => (
        <>
          <Caption x={12} y={26} text="Tu diapositiva" />
          <rect x={10} y={34} width={232} height={232} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.4} />
          <T x={18} y={52} size={12} bold anchor="start" color={TPAL.muted}>
            masa (g)
          </T>
          {ticks.map((v) => (
            <g key={v}>
              <path d={`M48,${Y(v)} H234`} stroke={TPAL.panelBorder} strokeWidth={1} />
              <T x={43} y={Y(v) + 4} size={12} anchor="end">
                {String(v)}
              </T>
            </g>
          ))}
          {shown(c.value).map((v, k) => (
            <g key={k}>
              <rect x={62 + k * 58} y={Y(v)} width={38} height={q(y0 - Y(v))} fill={TPAL.blueprint} fillOpacity={0.3} stroke={TPAL.blueprint} strokeWidth={1.8} />
              <T x={81 + k * 58} y={257} size={14} bold color={TPAL.blueprint}>
                {`${v} g`}
              </T>
              <T x={81 + k * 58} y={239} size={14} bold>
                {`P${k + 1}`}
              </T>
            </g>
          ))}
          <path d={`M48,56 V${y0} H234`} fill="none" stroke={TPAL.ink} strokeWidth={1.8} />
          {c.line === 1 && <path d={`M48,${Y(LIMIT)} H234`} stroke={TPAL.warn} strokeWidth={2.4} strokeDasharray="6 4" />}
          {c.line === 1 && (
            <T x={234} y={52} size={12} bold anchor="end" color={TPAL.warn}>
              límite; 700 g
            </T>
          )}
          {checked && <Badge x={126} y={292} text={ok ? "gráfica honrada" : "la gráfica engaña"} tone={ok ? "ok" : "warn"} />}
          <Fila y={26} title="Las barras empiezan en" name="origen" options={ORIGINS.map((v) => `${v} g`)} active={c.origin} onPick={(origin) => onChange({ ...c, origin })} />
          <Fila y={74} title="Valor de cada barra" name="valor" options={VALUES} active={c.value} onPick={(value) => onChange({ ...c, value })} />
          <Fila y={122} title="Línea del límite" name="línea" options={LINES} active={c.line} onPick={(line) => onChange({ ...c, line })} />
          <Fila y={170} title="Conclusión; cumple" name="cumple" options={CLAIMS} active={c.claim} onPick={(claim) => onChange({ ...c, claim })} />
          <Caption x={256} y={222} text="Cuaderno de ensayos, en gramos" />
          {WEIGHTS.map((w, k) => (
            <g key={k}>
              <T x={262} y={244 + k * 22} size={14} bold anchor="start">
                {`P${k + 1}`}
              </T>
              {w.map((v, i) => (
                <T key={i} x={326 + i * 54} y={244 + k * 22} size={14}>
                  {String(v)}
                </T>
              ))}
            </g>
          ))}
        </>
      )}
    </Lienzo>
  );
}

export default function L08Memoria() {
  const [state, setState] = useNotebookState("tec1b-08", INITIAL, validate);
  const result = state.checked ? checkChart(state) : null;
  const pages: NotebookPage[] = [
    { title: "Cada dato en su documento", beats: 2, tutor: { say: ["Piensa en alguien que quiere repetir tu proyecto sin poder preguntarte."], doubts: [{ id: "orden", label: "¿Qué más lleva la memoria?", message: "Un resumen, el problema y los requisitos, las alternativas que comparaste, las conclusiones y las fuentes." }] } },
    { title: "La lista de materiales", beats: 2, tutor: { say: ["Cada fila se multiplica por separado. El total se suma al final."] } },
    { title: "Contarlo en cinco minutos", beats: 2, tutor: { say: ["Una idea por diapositiva. Los datos, en una gráfica con unidades."], doubts: [{ id: "internet", label: "¿Puedo usar una imagen de internet?", message: "Solo si su licencia lo permite, y citando al autor. Que esté publicada no significa que sea libre." }] } },
    { title: "Una gráfica que no engañe", done: result?.ok === true, tutor: { say: ["Compara lo que dice la gráfica con el cuaderno de ensayos."], doubts: [{ id: "pista", label: "Dame una pista", message: "La altura de una barra se compara desde cero. Usa las tres pesadas de cada prototipo y después mira cuáles quedan bajo el límite." }] } },
  ];
  return (
    <Notebook lessonId="tec1b-08" title="Documentar y presentar" level="Tecnología e Ingeniería I; 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; memoria técnica"
              title="Cada dato en su documento"
              beat={beat}
              steps={[
                <p key="a">La <strong>memoria técnica</strong> permite que otra persona entienda, fabrique y compruebe tu proyecto.</p>,
                <p key="b">En el informe se escriben medidas con sus condiciones. «Aguanta bien» no es un resultado.</p>,
              ]}
            >
              <DocsScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; costes"
              title="La lista de materiales"
              beat={beat}
              steps={[
                <p key="a">La lista recoge cada pieza, cuántas hacen falta y cuánto cuesta una.</p>,
                <div key="b">
                  <p>Se multiplica en cada fila y se suman los resultados.</p>
                  <Formula tex={String.raw`13 + 0{,}80 + 1{,}60 = 15{,}40\ \text{€}`} />
                </div>,
              ]}
            >
              <PartsScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; presentación"
              title="Contarlo en cinco minutos"
              beat={beat}
              steps={[
                <p key="a">Una presentación técnica sigue el orden del proyecto, con un minuto para cada parte.</p>,
                <Note key="b" tone="blue">La conclusión dice también lo que no se cumple. Lo que no es tuyo se cita.</Note>,
              ]}
            >
              <TalkScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="presentar resultados"
            title="Una gráfica que no engañe"
            lead={<>Has pesado tres veces cada prototipo. El requisito es una masa media de 700&nbsp;g como máximo.</>}
            hint="Esta diapositiva hace creer algo que los datos no dicen. Corrígela hasta que cualquiera saque la conclusión correcta."
            action="Presentar"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <ChartScene state={state} onChange={(c) => setState({ ...c, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
