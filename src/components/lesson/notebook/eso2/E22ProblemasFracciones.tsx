"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { fr, show } from "./frac";

/** Barra partida en `d` partes; cada grupo pinta `k` partes con su color y su etiqueta. */
function Strip({ x, y, w, d, groups, h = 44 }: { x: number; y: number; w: number; d: number; groups: { k: number; color: string; label?: string }[]; h?: number }) {
  const pw = w / d;
  const starts = groups.map((_, i) => groups.slice(0, i).reduce((a, g) => a + g.k, 0));
  return (
    <g>
      {groups.map((g, i) => (
        <g key={i}>
          <rect x={x + starts[i]! * pw} y={y} width={g.k * pw} height={h} fill={`${g.color}55`} />
          {g.label && (
            <text x={x + (starts[i]! + g.k / 2) * pw} y={y + h + 20} textAnchor="middle" fontSize={13} fill={g.color}>
              {g.label}
            </text>
          )}
        </g>
      ))}
      {Array.from({ length: d + 1 }, (_, i) => (
        <line key={i} x1={x + i * pw} x2={x + i * pw} y1={y} y2={y + h} stroke={C.ink} strokeOpacity={0.5} />
      ))}
      <rect x={x} y={y} width={w} height={h} fill="none" stroke={C.ink} strokeWidth={2} />
    </g>
  );
}

/** Reto: un embalse lleno pierde 3/7 en julio y 3/4 de lo que queda en agosto. Medidas en 28 partes. */
const PARTS = 28,
  TH = 224,
  TY = 50;
const TANKS = [
  { x: 150, label: "tras julio", want: 16 },
  { x: 310, label: "tras agosto", want: 4 },
];

type State = { lv: number[]; checked: boolean };
const INITIAL: State = { lv: [28, 28], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const lv = Array.isArray(s.lv) && s.lv.length === 2 ? s.lv.map((v) => Math.round(num(v, 28, 0, 28))) : INITIAL.lv;
  return { lv, checked: s.checked === true };
};

export function checkReservoir(lv: number[]) {
  if (lv[0] !== 16) return { ok: false, message: `Tras julio marcas ${show(fr(lv[0]!, PARTS))} del embalse. Si pierde 3/7, conserva 4/7.` };
  if (lv[1] !== 4) return { ok: false, message: `Tras agosto marcas ${show(fr(lv[1]!, PARTS))}. Pierde 3/4 de lo que quedaba: conserva 1/4 de 4/7.` };
  return { ok: true, message: "Conseguido: tras julio, 4/7; tras agosto, 1/4 · 4/7 = 1/7 del embalse." };
}

export default function E22ProblemasFracciones() {
  const [state, setState] = useNotebookState("n2e-22", INITIAL, validate);
  const result = state.checked ? checkReservoir(state.lv) : null;

  const pages: NotebookPage[] = [
    {
      title: "Fracción de una cantidad",
      beats: 2,
      tutor: { say: ["Para hallar una fracción de una cantidad: se divide entre el denominador y se multiplica por el numerador."], doubts: [{ id: "juntas", label: "¿Puedo sumar las fracciones antes?", message: "Sí, si las dos son del total: 1/3 + 2/5 = 11/15 del total." }] },
    },
    {
      title: "El total a partir de una parte",
      beats: 2,
      tutor: { say: ["Si 3/8 del total son 120, cada octavo son 40 y el total, 8 · 40."], doubts: [{ id: "division", label: "¿Es una división?", message: "Sí: total = 120 : 3/8 = 120 · 8/3 = 320." }] },
    },
    {
      title: "Una fracción del resto",
      beats: 3,
      tutor: { say: ["Cuidado con «de lo que queda»: la segunda fracción se toma del resto, no del total."], doubts: [{ id: "error", label: "¿Error típico?", message: "Sumar 1/2 + 1/3 como si las dos fueran del total." }] },
    },
    {
      title: "Reto: el embalse en verano",
      done: result?.ok === true,
      tutor: { say: ["Marca el nivel del embalse después de julio y después de agosto."], doubts: [{ id: "pista", label: "Dame una pista", message: "Cada séptimo son 4 rayitas. Tras julio quedan 4 séptimos; de eso, en agosto queda la cuarta parte." }] },
    },
  ];

  return (
    <Notebook lessonId="n2e-22" title="Problemas con fracciones" level="2.º de ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · partes del total">Fracción de una cantidad</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Un quiosco recibe 225 revistas. Vende 1/3 por la mañana y 2/5 por la tarde.</p>
                  <Reveal at={0} beat={beat}>
                    <p>En quinceavos: 5 por la mañana y 6 por la tarde. Cada quinceavo son 225 : 15 = 15 revistas.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Quedan 4/15:</p>
                    <Formula tex="\dfrac{4}{15} \cdot 225 = 60 \text{ revistas}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="225 revistas partidas en quinceavos">
                    <text x={240} y={104} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.ink}>
                      225 revistas · cada quinceavo, 15
                    </text>
                    <Strip
                      x={30}
                      y={120}
                      w={420}
                      d={15}
                      groups={[
                        { k: 5, color: C.curve, label: "mañana" },
                        { k: 6, color: C.secant, label: "tarde" },
                        ...(beat >= 1 ? [{ k: 4, color: C.tangent, label: "quedan 60" }] : []),
                      ]}
                    />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · de la parte al todo">El total a partir de una parte</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Los delegados americanos son 3/8 del congreso, y son 120.</p>
                  <Reveal at={0} beat={beat}>
                    <p>3 octavos son 120: cada octavo, 40.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="8 \cdot 40 = 320 \text{ delegados}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tres octavos son 120">
                    <Strip x={40} y={120} w={400} d={8} groups={[{ k: 3, color: C.secant, label: "120" }, ...(beat >= 1 ? [{ k: 5, color: C.curve, label: "5 · 40 = 200" }] : [])]} />
                    {Array.from({ length: beat >= 1 ? 8 : 3 }, (_, i) => (
                      <text key={i} x={40 + (i + 0.5) * 50} y={148} textAnchor="middle" fontSize={13} fill={C.ink}>
                        40
                      </text>
                    ))}
                    {beat >= 1 && (
                      <text x={240} y={104} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.ink}>
                        total: 8 · 40 = 320
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · del resto, no del total">Una fracción del resto</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Ana gasta 1/2 de su dinero y después 1/3 de lo que le quedaba. Le sobran 20 €.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Primero gasta la mitad: 3/6.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Le quedaba la otra mitad, 3/6. Un tercio de eso es 1/6, no 1/3 del total.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Le sobran 2/6 = 1/3 del dinero, que son 20 €. Tenía 3 · 20 = 60 €.</p>
                    <Note tone="green">Comprobación: 30 + 10 + 20 = 60.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dinero de Ana partido en sextos">
                    <Strip
                      x={40}
                      y={120}
                      w={400}
                      d={6}
                      groups={[{ k: 3, color: C.curve, label: "1/2" }, ...(beat >= 1 ? [{ k: 1, color: C.secant, label: "1/3 del resto" }] : []), ...(beat >= 2 ? [{ k: 2, color: C.tangent, label: "20 €" }] : [])]}
                    />
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reto: el embalse en verano</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El embalse está lleno. En julio pierde 3/7 de su contenido y en agosto, 3/4 de lo que le quedaba. Arrastra el nivel de cada depósito.</p>
                <p className="nb-caption">Las rayas gruesas marcan séptimos.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: dos depósitos con nivel ajustable">
                  {TANKS.map((t, i) => {
                    const lv = state.lv[i]!;
                    const top = TY + TH - (lv / PARTS) * TH;
                    return (
                      <g key={t.label}>
                        <rect x={t.x} y={top} width={80} height={(lv / PARTS) * TH} fill={`${solved ? C.tangent : C.curve}55`} pointerEvents="none" />
                        {Array.from({ length: PARTS + 1 }, (_, k) => (
                          <line key={k} x1={t.x} x2={t.x + (k % 4 === 0 ? 80 : 14)} y1={TY + (k * TH) / PARTS} y2={TY + (k * TH) / PARTS} stroke={C.ink} strokeOpacity={k % 4 === 0 ? 0.6 : 0.3} pointerEvents="none" />
                        ))}
                        <rect x={t.x} y={TY} width={80} height={TH} fill="none" stroke={C.ink} strokeWidth={2} pointerEvents="none" />
                        <text x={t.x + 40} y={TY + TH + 22} textAnchor="middle" fontSize={14} fill={C.ink}>
                          {t.label}
                        </text>
                        <DraggablePoint
                          x={t.x + 80}
                          y={top}
                          label={`Nivel ${t.label}`}
                          color={solved ? C.tangent : C.point}
                          step={TH / PARTS}
                          onMove={(_, my) => setState((s) => ({ lv: s.lv.map((v, j) => (j === i ? Math.max(0, Math.min(PARTS, Math.round(((TY + TH - my) / TH) * PARTS))) : v)), checked: false }))}
                        />
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
