"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, DimLine, TPAL, q } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { ChallengeSheet, Chip, Lienzo, T, TheorySheet, index } from "../tec3/hoja";
import { Caption, Press, SpecRow, n } from "../tec3/piezas";

/** Tecnología 4.º ESO · 01 Proyectos de ingeniería · 3. Croquis, planos y modelado digital. */

/** Escuadra en L: medidas reales en mm. */
export const PIECE = { wide: 240, tall: 120, deep: 100, thick: 40, hole: 10 } as const;
export const SCALES = [1, 2, 5] as const;
export const MARGIN = 10;
export const GAP = 24;
/** Detalle más pequeño que se lee bien en el papel (mm). */
export const MIN_DETAIL = 4;
export type Sheet = { paper: number; turn: number; scale: number; planBelow: boolean; sideRight: boolean; real: boolean };
/** Tamaño del papel (ancho, alto): A4 o A3, en vertical (0) u horizontal (1). */
export const paperSize = (s: Sheet): [number, number] => {
  const [a, b] = s.paper === 0 ? [210, 297] : [297, 420];
  return s.turn === 0 ? [a, b] : [b, a];
};
/** Lo que ocupan las vistas en el papel, con la separación entre ellas y los bordes. */
export const layout = (s: Sheet): [number, number] => {
  const k = SCALES[s.scale];
  return [(PIECE.wide + PIECE.deep) / k + 3 * GAP, (PIECE.tall + PIECE.deep) / k + 3 * GAP];
};
export const fits = (s: Sheet) => {
  const [w, h] = layout(s);
  const [pw, ph] = paperSize(s);
  return w <= pw - 2 * MARGIN && h <= ph - 2 * MARGIN;
};
export const holeOnPaper = (s: Sheet) => PIECE.hole / SCALES[s.scale];

export function checkSheet(s: Sheet) {
  const [w, h] = layout(s);
  const [pw, ph] = paperSize(s);
  if (!fits(s)) return { ok: false, message: `Las vistas ocupan ${n(w, 0)} × ${n(h, 0)} mm y en el papel hay ${pw - 2 * MARGIN} × ${ph - 2 * MARGIN}. Se salen del marco.` };
  if (holeOnPaper(s) < MIN_DETAIL) return { ok: false, message: `Cabe de sobra, pero el agujero de 10 mm queda en ${n(holeOnPaper(s))} mm y no se lee. La escala es demasiado pequeña.` };
  if (!s.planBelow) return { ok: false, message: "La planta está encima del alzado. En el sistema europeo, lo que se ve desde arriba se dibuja debajo, y el taller haría la pieza al revés." };
  if (!s.sideRight) return { ok: false, message: "El perfil izquierdo está a la izquierda. En el sistema europeo, lo que se ve desde la izquierda se dibuja a la derecha del alzado." };
  if (!s.real) return { ok: false, message: `La cota dice ${n(PIECE.wide / SCALES[s.scale], 0)}, que es lo que mide el papel. El taller cortaría una pieza más pequeña de lo debido.` };
  return { ok: true, message: `El plano cabe, se lee y dice 240 mm, la medida real. A escala 1:${SCALES[s.scale]}, el taller puede fabricar la pieza.` };
}

type State = Sheet & { checked: boolean };
const INITIAL: State = { paper: 0, turn: 0, scale: 0, planBelow: false, sideRight: false, real: false, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { paper: index(s.paper, 2, 0), turn: index(s.turn, 2, 0), scale: index(s.scale, 3, 0), planBelow: s.planBelow === true, sideRight: s.sideRight === true, real: s.real === true, checked: s.checked === true };
};

/** El agujero atraviesa la base: en alzado y perfil son dos aristas ocultas. */
const HiddenHole = ({ x, y, k, c }: { x: number; y: number; k: number; c: string }) => (
  <path d={[-1, 1].map((s) => `M${q(x + (s * PIECE.hole * k) / 2)},${q(y + (PIECE.tall - PIECE.thick) * k)} v${q(PIECE.thick * k)}`).join(" ")} stroke={c} strokeWidth={0.9} strokeDasharray="3 2" />
);

/** Las tres vistas de la escuadra; `k` es px por mm real y (x, y) la esquina superior izquierda. */
const Front = ({ x, y, k, c = TPAL.ink }: { x: number; y: number; k: number; c?: string }) => (
  <g>
    <path d={`M${q(x)},${q(y)} h${q(PIECE.thick * k)} v${q((PIECE.tall - PIECE.thick) * k)} h${q((PIECE.wide - PIECE.thick) * k)} v${q(PIECE.thick * k)} h${q(-PIECE.wide * k)} Z`} fill={TPAL.blueprintSoft} stroke={c} strokeWidth={2} strokeLinejoin="round" />
    <HiddenHole x={x + 150 * k} y={y} k={k} c={c} />
  </g>
);
const Plan = ({ x, y, k, c = TPAL.ink }: { x: number; y: number; k: number; c?: string }) => (
  <g>
    <rect x={q(x)} y={q(y)} width={q(PIECE.wide * k)} height={q(PIECE.deep * k)} fill={TPAL.blueprintSoft} stroke={c} strokeWidth={2} />
    <path d={`M${q(x + PIECE.thick * k)},${q(y)} v${q(PIECE.deep * k)}`} stroke={c} strokeWidth={1.8} />
    <circle cx={q(x + 150 * k)} cy={q(y + 50 * k)} r={q(Math.max(0.8, 5 * k))} fill="#ffffff" stroke={c} strokeWidth={1.2} />
  </g>
);
const Side = ({ x, y, k, c = TPAL.ink }: { x: number; y: number; k: number; c?: string }) => (
  <g>
    <rect x={q(x)} y={q(y)} width={q(PIECE.deep * k)} height={q(PIECE.tall * k)} fill={TPAL.blueprintSoft} stroke={c} strokeWidth={2} />
    <path d={`M${q(x)},${q(y + (PIECE.tall - PIECE.thick) * k)} h${q(PIECE.deep * k)}`} stroke={c} strokeWidth={1.4} strokeDasharray="4 3" />
    <HiddenHole x={x + 50 * k} y={y} k={k} c={c} />
  </g>
);

/** La escuadra en perspectiva caballera. */
function Iso({ x, y, k }: { x: number; y: number; k: number }) {
  const d = PIECE.deep * k * 0.45;
  const p = (a: number, b: number, back = false) => `${q(x + a * k + (back ? d : 0))},${q(y + b * k - (back ? d : 0))}`;
  const { wide: w, tall: h, thick: t } = PIECE;
  return (
    <g stroke={TPAL.ink} strokeWidth={2} strokeLinejoin="round" pointerEvents="none">
      <path d={`M${p(0, 0)} L${p(0, 0, true)} L${p(t, 0, true)} L${p(t, 0)} Z`} fill="#dbeafe" />
      <path d={`M${p(t, 0)} L${p(t, 0, true)} L${p(t, h - t, true)} L${p(t, h - t)} Z`} fill="#93c5fd" />
      <path d={`M${p(t, h - t)} L${p(t, h - t, true)} L${p(w, h - t, true)} L${p(w, h - t)} Z`} fill="#dbeafe" />
      <path d={`M${p(w, h - t)} L${p(w, h - t, true)} L${p(w, h, true)} L${p(w, h)} Z`} fill="#93c5fd" />
      <path d={`M${p(0, 0)} L${p(t, 0)} L${p(t, h - t)} L${p(w, h - t)} L${p(w, h)} L${p(0, h)} Z`} fill="#bfdbfe" />
      <ellipse cx={q(x + 150 * k + d / 2)} cy={q(y + (h - t) * k - d / 2)} rx={q(9 * k)} ry={q(4.5 * k)} fill="#ffffff" strokeWidth={1.6} />
    </g>
  );
}

function StepsScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Croquis a mano de una escuadra" : beat === 1 ? "Croquis y modelo en tres dimensiones" : "Croquis, modelo y archivo para fabricar"}>
      {() => (
        <>
          <g fill="none" stroke={TPAL.steelStroke} strokeWidth={2} strokeLinecap="round">
            <path d="M34,98 Q35,130 34,166 M33,166 Q80,168 126,165 M126,166 Q127,154 126,144 M127,144 Q90,146 56,144 M55,145 Q54,120 55,98 M56,98 Q44,97 33,98" />
          </g>
          <T x={80} y={206} size={17} bold>
            croquis
          </T>
          <T x={80} y={228} size={14} color={TPAL.muted}>
            para pensar
          </T>
          {beat >= 1 && (
            <g>
              <Flecha x1={142} y1={136} x2={172} y2={136} width={2.4} />
              <Iso x={184} y={102} k={0.42} />
              <T x={242} y={206} size={17} bold color={TPAL.blueprint}>
                modelo 3D
              </T>
              <T x={242} y={228} size={14} color={TPAL.muted}>
                para comprobar
              </T>
            </g>
          )}
          {beat >= 2 && (
            <g>
              <Flecha x1={316} y1={136} x2={346} y2={136} width={2.4} />
              <path d="M368,92 h56 l16,16 v64 h-72 Z" fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={2.4} strokeLinejoin="round" />
              <T x={404} y={146} size={20} bold color={TPAL.ok}>
                STL
              </T>
              <T x={404} y={206} size={17} bold color={TPAL.ok}>
                archivo
              </T>
              <T x={404} y={228} size={14} color={TPAL.muted}>
                para fabricar
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function ViewsScene({ beat }: { beat: number }) {
  const k = 0.75;
  return (
    <Lienzo label={beat === 0 ? "Alzado de la escuadra, vista de frente" : beat === 1 ? "La planta se dibuja debajo del alzado" : "El perfil izquierdo se dibuja a la derecha del alzado"}>
      {() => (
        <>
          <Front x={70} y={50} k={k} />
          <T x={176} y={76} size={16} bold color={TPAL.blueprint}>
            alzado
          </T>
          {beat >= 1 && (
            <g>
              <path d="M70,144 V186 M250,144 V186" stroke={TPAL.accent} strokeWidth={1.4} strokeDasharray="5 4" />
              <Plan x={70} y={190} k={k} />
              <T x={160} y={288} size={16} bold color={TPAL.blueprint}>
                planta
              </T>
            </g>
          )}
          {beat >= 2 && (
            <g>
              <path d="M254,50 H312 M254,140 H312" stroke={TPAL.accent} strokeWidth={1.4} strokeDasharray="5 4" />
              <Side x={316} y={50} k={k} />
              <T x={354} y={164} size={16} bold color={TPAL.blueprint}>
                perfil izquierdo
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function ScaleScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "A escala 1:2, los 240 mm ocupan 120 en el papel" : "La cota dice 240, la medida real"}>
      {() => (
        <>
          <Front x={120} y={96} k={1} />
          {beat >= 1 && <DimLine x1={120} y1={216} x2={360} y2={216} offset={26} label="240" />}
          <T x={250} y={130} size={17} bold color={TPAL.accent}>
            escala 1:2
          </T>
          {beat >= 1 && (
            <T x={240} y={284} size={15.5} bold color={TPAL.ok}>
              la cota lleva la medida real
            </T>
          )}
        </>
      )}
    </Lienzo>
  );
}

const PX = 0.54;
function SheetScene({ state, onChange }: { state: State; onChange: (s: Sheet) => void }) {
  const tested = state.checked;
  const res = checkSheet(state);
  const sheet: Sheet = { paper: state.paper, turn: state.turn, scale: state.scale, planBelow: state.planBelow, sideRight: state.sideRight, real: state.real };
  const [pw, ph] = paperSize(state);
  const [lw, lh] = layout(state);
  const den = SCALES[state.scale];
  const k = PX / den;
  const x0 = 10 + (MARGIN + GAP) * PX;
  const y0 = 32 + (MARGIN + GAP) * PX;
  const xFront = x0 + (state.sideRight ? 0 : PIECE.deep * k + GAP * PX);
  const xSide = x0 + (state.sideRight ? PIECE.wide * k + GAP * PX : 0);
  const yFront = y0 + (state.planBelow ? 0 : PIECE.deep * k + GAP * PX);
  const yPlan = y0 + (state.planBelow ? PIECE.tall * k + GAP * PX : 0);
  const out = tested && !fits(state);
  const c = out ? TPAL.warn : TPAL.ink;
  const cota = state.real ? PIECE.wide : PIECE.wide / den;
  const badView = (wrong: boolean) => (tested && !out && wrong ? TPAL.warn : c);
  const two = (y: number, title: string, options: [string, string], active: number, name: string, pick: (v: number) => void) => (
    <g>
      <Caption x={256} y={y} text={title} />
      {options.map((o, i) => (
        <Chip key={o} x={256 + i * 105} y={y + 6} w={101} text={o} label={`${name}: ${o}`} active={active === i} onPress={() => pick(i)} />
      ))}
    </g>
  );
  const status = (good: boolean) => (!tested ? "pending" : good ? "ok" : "fail") as "pending" | "ok" | "fail";
  return (
    <Lienzo label={`Plano en A${state.paper === 0 ? 4 : 3} ${state.turn === 0 ? "vertical" : "horizontal"} a escala 1:${den}; cota ${n(cota, 0)}`}>
      {() => (
        <>
          <rect x={10} y={32} width={q(pw * PX)} height={q(ph * PX)} fill="#ffffff" stroke={TPAL.steelDark} strokeWidth={1.4} />
          <rect x={q(10 + MARGIN * PX)} y={q(32 + MARGIN * PX)} width={q((pw - 2 * MARGIN) * PX)} height={q((ph - 2 * MARGIN) * PX)} fill="none" stroke={TPAL.steelStroke} strokeWidth={1.6} />
          <Caption x={12} y={24} text={`Papel A${state.paper === 0 ? 4 : 3}`} />
          <Front x={xFront} y={yFront} k={k} c={c} />
          <path d={`M${q(xFront)},${q(yFront - 2.2)} h${q(PIECE.wide * k)}`} stroke={tested && !state.real ? TPAL.warn : TPAL.blueprint} strokeWidth={1.2} />
          <T x={xFront + (PIECE.wide * k) / 2} y={yFront - 4.8} size={9} bold color={tested && !state.real ? TPAL.warn : TPAL.blueprint}>
            {n(cota, 0)}
          </T>
          <Press label={`planta ${state.planBelow ? "debajo" : "encima"} del alzado`} onPress={() => onChange({ ...sheet, planBelow: !state.planBelow })}>
            <Plan x={xFront} y={yPlan} k={k} c={badView(!state.planBelow)} />
          </Press>
          <Press label={`perfil izquierdo a la ${state.sideRight ? "derecha" : "izquierda"} del alzado`} onPress={() => onChange({ ...sheet, sideRight: !state.sideRight })}>
            <Side x={xSide} y={yFront} k={k} c={badView(!state.sideRight)} />
          </Press>
          {tested && <Badge x={122} y={298} text={res.ok ? "plano listo" : out ? "no cabe" : holeOnPaper(state) < MIN_DETAIL ? "no se lee" : !state.planBelow || !state.sideRight ? "vistas cambiadas" : "cota equivocada"} tone={res.ok ? "ok" : "warn"} />}

          <g>
            {two(26, "Papel", ["A4", "A3"], state.paper, "papel", (v) => onChange({ ...sheet, paper: v }))}
            {two(72, "Posición", ["vertical", "horizontal"], state.turn, "posición", (v) => onChange({ ...sheet, turn: v }))}
            <Caption x={256} y={118} text="Escala" />
            {SCALES.map((v, i) => (
              <Chip key={v} x={256 + i * 70} y={124} w={66} text={`1:${v}`} label={`escala 1:${v}`} active={state.scale === i} onPress={() => onChange({ ...sheet, scale: i })} />
            ))}
            {two(164, "Cota del ancho", ["medida en papel", "medida real"], state.real ? 1 : 0, "cota", (v) => onChange({ ...sheet, real: v === 1 }))}
          </g>
          <SpecRow x={256} y={206} w={208} label="cabe en el marco" value={tested ? `${n(lw, 0)} × ${n(lh, 0)} mm` : "sin probar"} status={status(fits(state))} />
          <SpecRow x={256} y={231} w={208} label="agujero ≥ 4 mm" value={tested ? `${n(holeOnPaper(state))} mm` : "sin probar"} status={status(holeOnPaper(state) >= MIN_DETAIL)} />
          <SpecRow x={256} y={256} w={208} label="vistas en su sitio" value={tested ? (state.planBelow && state.sideRight ? "sí" : "no") : "sin probar"} status={status(state.planBelow && state.sideRight)} />
          <SpecRow x={256} y={281} w={208} label="cota real" value={tested ? (state.real ? "sí" : "no") : "sin probar"} status={status(state.real)} />
        </>
      )}
    </Lienzo>
  );
}

export default function L03Plano() {
  const [state, setState] = useNotebookState("tec4-03", INITIAL, validate);
  const result = state.checked ? checkSheet(state) : null;
  const pages: NotebookPage[] = [
    { title: "De la idea al archivo", beats: 3, tutor: { say: ["Guarda una versión del modelo antes de cada cambio importante."], doubts: [{ id: "formatos", label: "¿Qué archivo necesita cada máquina?", message: "La impresora 3D parte de un STL. La cortadora láser usa dibujos en DXF o SVG, y las fresadoras, código G." }] } },
    { title: "Cada vista en su sitio", beats: 3, tutor: { say: ["Imagina que vuelcas la pieza sobre el papel. Lo que estaba arriba queda abajo."], doubts: [{ id: "discontinua", label: "¿Qué es la línea discontinua?", message: "Una arista oculta. Desde la izquierda, la pared tapa la base, así que su borde se dibuja a trazos. Las dos rayas cortas son el agujero, que atraviesa la base." }] } },
    { title: "Escala y cotas", beats: 2, tutor: { say: ["1:2 significa que 1 mm del papel son 2 mm de la pieza."] } },
    { title: "Prepara el plano", done: result?.ok === true, tutor: { say: ["Pulsa la planta o el perfil para cambiarlos de lado."], doubts: [{ id: "pista", label: "Dame una pista", message: "Cuanto más grande es el dibujo, mejor se lee, pero tiene que caber. Suma los anchos del alzado y del perfil a cada escala." }] } },
  ];
  return (
    <Notebook lessonId="tec4-03" title="Croquis, planos y modelado" level="Tecnología; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; del croquis al modelo"
              title="De la idea al archivo"
              beat={beat}
              steps={[
                <p key="a">El <strong>croquis</strong> se hace rápido y a mano, para pensar y contar una idea.</p>,
                <p key="b">El <strong>modelo 3D</strong> se construye con programas de CAD. Permite comprobar medidas y encajes antes de gastar material.</p>,
                <p key="c">Del modelo salen los planos y los archivos que leen las máquinas.</p>,
              ]}
            >
              <StepsScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; vistas"
              title="Cada vista en su sitio"
              beat={beat}
              steps={[
                <p key="a">El <strong>alzado</strong> es la vista de frente. Muestra el ancho y el alto.</p>,
                <p key="b">La <strong>planta</strong> es la vista desde arriba. En el sistema europeo se dibuja debajo.</p>,
                <p key="c">El <strong>perfil izquierdo</strong> es la vista desde la izquierda, y se dibuja a la derecha.</p>,
              ]}
            >
              <ViewsScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; escala"
              title="Escala y cotas"
              beat={beat}
              steps={[
                <div key="a">
                  <p>A escala 1:2, una pieza de 240&nbsp;mm ocupa en el papel:</p>
                  <Formula tex={String.raw`\dfrac{240}{2} = 120\ \text{mm}`} />
                </div>,
                <div key="b">
                  <p>Aun así, en la <strong>cota</strong> se escribe 240.</p>
                  <Note tone="blue">Quien fabrica lee las cotas. No mide el papel.</Note>
                </div>,
              ]}
            >
              <ScaleScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="componer un plano"
            title="Prepara el plano"
            lead={<>Coloca las vistas de una escuadra de 240&nbsp;×&nbsp;120&nbsp;×&nbsp;100&nbsp;mm para que el taller pueda leerlas y fabricarla.</>}
            hint="Elige el papel y la escala. Pulsa la planta o el perfil del dibujo para cambiarlos de lado."
            action="Enviar al taller"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <SheetScene state={state} onChange={(s) => setState({ ...s, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
