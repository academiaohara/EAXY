"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, DimLine, ForceArrow, TPAL, q } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { ChallengeSheet, Lienzo, T, TheorySheet, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Fila, mark } from "../tec4/fila";
import { Caja, sag } from "./proyecto";

/** Tecnología e Ingeniería I · 01 Proyectos · 7. Construcción, ensayo y mejora de prototipos. */

export const THICK = [10, 12, 16, 19] as const;
export const RIBS = ["sin listón", "a lo ancho", "a lo largo"] as const;
export const REQ = { sag: 2, mass: 1.25 } as const;
const SPAN = 600;
const WIDTH = 200;
const RIB = { w: 10, h: 30 } as const;
export type Board = { thick: number; rib: number };
/** Balda de tablero DM (3000 MPa; 750 kg/m³) con 80 N en el centro. El listón solo suma rigidez si va a lo largo. */
export function measure(b: Board) {
  const t = THICK[b.thick];
  const plate = WIDTH * t;
  let inertia = (WIDTH * t ** 3) / 12;
  if (b.rib === 2) {
    const rib = RIB.w * RIB.h;
    const c = (plate * (t / 2) + rib * (t + RIB.h / 2)) / (plate + rib);
    inertia += plate * (c - t / 2) ** 2 + (RIB.w * RIB.h ** 3) / 12 + rib * (t + RIB.h / 2 - c) ** 2;
  }
  const ribLength = [0, WIDTH, SPAN][b.rib];
  return { sag: sag(80, SPAN, 3000, inertia), mass: (plate * SPAN + RIB.w * RIB.h * ribLength) * 750e-9 };
}

export function checkBoard(b: Board) {
  const m = measure(b);
  if (m.sag > REQ.sag) return { ok: false, message: b.rib === 1 ? `Se hunde ${n(m.sag, 1)} mm. El listón a lo ancho pesa, pero no ayuda: la balda se dobla en la otra dirección.` : `Se hunde ${n(m.sag, 1)} mm y el límite es 2 mm. Le falta rigidez.` };
  if (m.mass > REQ.mass) return { ok: false, message: `Se hunde ${n(m.sag, 1)} mm, pero pesa ${n(m.mass)} kg. El máximo es 1,25 kg. Busca rigidez sin poner más tablero.` };
  return { ok: true, message: `Se hunde ${n(m.sag, 1)} mm y pesa ${n(m.mass)} kg. El listón añade canto donde hace falta con muy poco material.` };
}

type State = Board & { checked: boolean };
const INITIAL: State = { thick: 0, rib: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { thick: index(s.thick, 4, 0), rib: index(s.rib, 3, 0), checked: s.checked === true };
};

function KindsScene({ beat }: { beat: number }) {
  const rows = [
    ["¿cabe en la mano?", "maqueta de cartón"],
    ["¿funciona?", "prototipo funcional"],
    ["¿y si cambio el grosor?", "simulación"],
    ["¿se fabrica bien en serie?", "preserie"],
  ] as const;
  return (
    <Lienzo label={beat === 0 ? "Cuatro preguntas que puede responder un prototipo" : "Cada pregunta con el prototipo que la responde"}>
      {() => (
        <>
          {rows.map(([a, b], k) => (
            <g key={a}>
              <Caja x={14} y={22 + k * 72} w={214} h={50} text={a} tone="blue" size={17} />
              {beat >= 1 && (
                <g>
                  <Flecha x1={234} y1={47 + k * 72} x2={270} y2={47 + k * 72} width={2.4} />
                  <Caja x={278} y={22 + k * 72} w={188} h={50} text={b} tone="ok" size={17} />
                </g>
              )}
            </g>
          ))}
        </>
      )}
    </Lienzo>
  );
}

function ToleranceScene({ beat }: { beat: number }) {
  const px = (v: number) => q(240 + (v - 8) * 860);
  const pieces = [
    [7.95, true],
    [8.2, false],
  ] as const;
  return (
    <Lienzo label={beat === 0 ? "Zona admisible de 7,9 a 8,1 mm" : "Una pieza de 7,95 mm se acepta y otra de 8,2 mm se rechaza"}>
      {() => (
        <>
          <rect x={px(7.9)} y={112} width={q(px(8.1) - px(7.9))} height={72} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={2} />
          <path d="M30,184 H450" stroke={TPAL.ink} strokeWidth={2.4} />
          {[7.8, 7.9, 8, 8.1, 8.2].map((v) => (
            <g key={v}>
              <path d={`M${px(v)},178 V190`} stroke={TPAL.ink} strokeWidth={2} />
              <T x={px(v)} y={212} size={17} bold>
                {n(v)}
              </T>
            </g>
          ))}
          <T x={240} y={244} size={16} color={TPAL.muted}>
            diámetro (mm)
          </T>
          <T x={240} y={92} size={20} bold color={TPAL.ok}>
            8 ± 0,1 mm
          </T>
          {beat >= 1 &&
            pieces.map(([v, good]) => (
              <g key={v}>
                <circle cx={px(v)} cy={150} r={11} fill={good ? TPAL.ok : TPAL.warn} stroke="#ffffff" strokeWidth={2} />
                <T x={good ? 116 : px(v)} y={good ? 156 : 128} size={17} bold anchor={good ? "end" : "middle"} color={good ? TPAL.ok : TPAL.warn}>
                  {good ? "7,95; vale" : "no vale"}
                </T>
              </g>
            ))}
        </>
      )}
    </Lienzo>
  );
}

function StiffScene({ beat }: { beat: number }) {
  const boards = [
    [10, 40, "se hunde 8 mm"],
    [20, 5, "se hunde 1 mm"],
  ] as const;
  return (
    <Lienzo label={beat === 0 ? "Tabla de 10 mm que se hunde 8 mm" : "Con el doble de grosor se hunde ocho veces menos"}>
      {() => (
        <>
          {boards.slice(0, beat + 1).map(([t, drop, text], k) => {
            const y = 78 + k * 140;
            return (
              <g key={t}>
                <path d={`M60,${y} Q210,${y + 2 * drop} 360,${y} V${y + t} Q210,${y + t + 2 * drop} 60,${y + t} Z`} fill={TPAL.woodMid} stroke={TPAL.woodStroke} strokeWidth={2} />
                <path d={`M60,${y + t} l-13,24 h26 Z M360,${y + t} l-13,24 h26 Z`} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2} />
                <ForceArrow x1={210} y1={y - 44} x2={210} y2={y + drop - 3} color={TPAL.warn} width={3.4} />
                <T x={384} y={y + 6} size={17} bold anchor="start" color={TPAL.woodStroke}>
                  {`${t} mm`}
                </T>
                <T x={210} y={y + t + drop + 26} size={18} bold color={k ? TPAL.ok : TPAL.warn}>
                  {text}
                </T>
              </g>
            );
          })}
        </>
      )}
    </Lienzo>
  );
}

function BoardScene({ state, onChange }: { state: State; onChange: (b: Board) => void }) {
  const { checked } = state;
  const b: Board = { thick: state.thick, rib: state.rib };
  const m = measure(b);
  const ok = checked && checkBoard(b).ok;
  const t = THICK[b.thick] * 0.8;
  const drop = checked ? m.sag * 5 : 0;
  const y = 96;
  return (
    <Lienzo label={`Balda de ${THICK[b.thick]} mm, ${RIBS[b.rib]}${checked ? `; se hunde ${n(m.sag, 1)} mm` : ""}`}>
      {() => (
        <>
          <Caption x={12} y={26} text="El ensayo, de frente" />
          {b.rib === 2 && <path d={`M34,${q(y + t)} Q123,${q(y + t + 2 * drop)} 212,${q(y + t)} v20 Q123,${q(y + t + 20 + 2 * drop)} 34,${q(y + t + 20)} Z`} fill={TPAL.woodDark} stroke={TPAL.woodStroke} strokeWidth={1.6} />}
          {b.rib === 1 && <rect x={119} y={q(y + t + drop)} width={8} height={20} fill={TPAL.woodDark} stroke={TPAL.woodStroke} strokeWidth={1.6} />}
          <path d={`M24,${y} Q123,${q(y + 2 * drop)} 222,${y} V${q(y + t)} Q123,${q(y + t + 2 * drop)} 24,${q(y + t)} Z`} fill={TPAL.woodMid} stroke={TPAL.woodStroke} strokeWidth={1.8} />
          {[24, 222].map((x) => (
            <path key={x} d={`M${x},${q(y + t)} l-8,${q(50 - t)} h16 Z`} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={1.6} />
          ))}
          <ForceArrow x1={123} y1={56} x2={123} y2={q(y + drop - 2)} color={TPAL.warn} width={3} />
          <T x={136} y={62} size={15} bold anchor="start" color={TPAL.warn}>
            80 N
          </T>
          <DimLine x1={24} y1={156} x2={222} y2={156} offset={12} label="600 mm" />
          <Caption x={12} y={206} text="La balda, por debajo" />
          <rect x={48} y={216} width={150} height={50} fill={TPAL.woodLight} stroke={TPAL.woodStroke} strokeWidth={1.8} />
          {b.rib === 1 && <rect x={120} y={216} width={6} height={50} fill={TPAL.woodDark} stroke={TPAL.woodStroke} strokeWidth={1.2} />}
          {b.rib === 2 && <rect x={48} y={238} width={150} height={6} fill={TPAL.woodDark} stroke={TPAL.woodStroke} strokeWidth={1.2} />}
          {checked && <Badge x={123} y={296} text={ok ? "prototipo aprobado" : "otra vuelta"} tone={ok ? "ok" : "warn"} />}
          <Fila y={26} title="Grosor del tablero" name="grosor" options={THICK.map((v) => `${v} mm`)} active={b.thick} onPick={(thick) => onChange({ ...b, thick })} />
          <Fila y={82} title="Listón por debajo" name="listón" options={RIBS} active={b.rib} onPick={(rib) => onChange({ ...b, rib })} />
          <Caption x={256} y={148} text="Resultado del ensayo" />
          <SpecRow x={256} y={156} w={206} label="se hunde hasta 2 mm" value={checked ? `${n(m.sag, 1)} mm` : "sin ensayar"} status={mark(checked, m.sag <= REQ.sag)} />
          <SpecRow x={256} y={184} w={206} label="masa hasta 1,25 kg" value={checked ? `${n(m.mass)} kg` : "sin pesar"} status={mark(checked, m.mass <= REQ.mass)} />
          <T x={359} y={234} size={13} color={TPAL.muted}>
            la curva se dibuja exagerada
          </T>
        </>
      )}
    </Lienzo>
  );
}

export default function L07Prototipo() {
  const [state, setState] = useNotebookState("tec1b-07", INITIAL, validate);
  const result = state.checked ? checkBoard(state) : null;
  const pages: NotebookPage[] = [
    { title: "Un prototipo por pregunta", beats: 2, tutor: { say: ["Elige el más barato que responda a la duda que tienes ahora."] } },
    { title: "Medir con tolerancia", beats: 2, tutor: { say: ["Ninguna pieza sale exacta. La tolerancia dice cuánto se admite."], doubts: [{ id: "vv", label: "¿Verificar y validar es lo mismo?", message: "Verificar es medir si se cumple un requisito. Validar es comprobar con usuarios que resuelve su necesidad." }] } },
    { title: "El grosor manda", beats: 2, tutor: { say: ["El grosor está elevado al cubo. Al duplicarlo, la rigidez se multiplica por 2 · 2 · 2."] } },
    { title: "Mejora la balda", done: result?.ok === true, tutor: { say: ["Ensaya, busca la causa del fallo y cambia una sola cosa cada vez."], doubts: [{ id: "pista", label: "Dame una pista", message: "Un tablero más grueso arregla la curva, pero pesa. Prueba a ganar canto con un listón y fíjate en su dirección." }] } },
  ];
  return (
    <Notebook lessonId="tec1b-07" title="Prototipos y ensayos" level="Tecnología e Ingeniería I; 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; prototipos"
              title="Un prototipo por pregunta"
              beat={beat}
              steps={[
                <p key="a">Un <strong>prototipo</strong> se construye para responder a una pregunta antes de fabricar el producto definitivo.</p>,
                <p key="b">Cada pregunta pide un tipo distinto. Para saber si algo cabe en la mano basta con cartón.</p>,
              ]}
            >
              <KindsScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; ensayos"
              title="Medir con tolerancia"
              beat={beat}
              steps={[
                <div key="a">
                  <p>La <strong>tolerancia</strong> es la variación que se admite en una medida.</p>
                  <Formula tex={String.raw`8 \pm 0{,}1 \;\rightarrow\; \text{de } 7{,}9 \text{ a } 8{,}1\ \text{mm}`} />
                </div>,
                <p key="b">Una pieza de 7,95&nbsp;mm se acepta. Otra de 8,2&nbsp;mm se rechaza, aunque a simple vista parezcan iguales.</p>,
              ]}
            >
              <ToleranceScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; rigidez"
              title="El grosor manda"
              beat={beat}
              steps={[
                <p key="a">Una tabla apoyada en los extremos se hunde al cargarla. Esa distancia se llama <strong>flecha</strong>.</p>,
                <div key="b">
                  <p>La flecha <em>f</em> depende del cubo del grosor <em>e</em>.</p>
                  <Formula tex={String.raw`f \propto \frac{1}{e^3}`} />
                  <Note tone="blue">Con el doble de grosor se hunde 8 veces menos, pero pesa el doble.</Note>
                </div>,
              ]}
            >
              <StiffScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="ensayar y corregir"
            title="Mejora la balda"
            lead={<>Con 80&nbsp;N en el centro, la balda puede hundirse 2&nbsp;mm como máximo. No debe pesar más de 1,25&nbsp;kg.</>}
            hint="Elige el grosor y decide si pegas por debajo un listón de 10 × 30 mm y en qué dirección. Ensaya las veces que quieras."
            action="Cargar la balda"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <BoardScene state={state} onChange={(b) => setState({ ...b, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
