"use client";

import { hsub } from "../svg-sub";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { P, q } from "./dibujo";
import { fmt } from "./capchart";
import { groupingCost, ppGroup } from "./mrp";
import { LEVEL4 } from "./mrptable";
import { L3, L3_CHALLENGE, L3_POQ, checkL3, startsFromCuts } from "./tema4-datos";
import { M03_DOUBTS } from "./tema4-dudas";

/** Planificación de la Producción; Tema 6; 3. Tipos de lote: lote a lote, POQ y partes-período. */

const r = String.raw;
const LOT_COLORS = ["#a9cbef", "#f5c59a", "#b9e0c2", "#e3c3ec", "#f6e39a", "#f4b7b2"];

/**
 * Necesidades netas por periodo, agrupadas en lotes (cada lote se recibe en su primer periodo). Con `onToggle`, los
 * huecos entre periodos son botones que cortan o juntan lotes.
 */
function LotStrip({ nn, starts, cl, ch, onToggle, label }: { nn: readonly number[]; starts: readonly number[]; cl: number; ch: number; onToggle?: (cut: number) => void; label: string }) {
  const n = nn.length;
  const x0 = 40;
  const cw = 66;
  const y0 = 70;
  const s = [...new Set([0, ...starts])].sort((a, b) => a - b);
  const groupOf = (t: number) => s.filter((v) => v <= t).length - 1;
  const cost = groupingCost(nn, s, cl, ch);
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label={label}>
      <text x={x0} y={y0 - 34} fontSize={12} fill={P.muted}>
        Necesidades netas por periodo
      </text>
      {nn.map((v, t) => {
        const g = groupOf(t);
        const first = s[g] === t;
        const lot = nn.slice(s[g]!, s[g + 1] ?? n).reduce((a, b) => a + b, 0);
        return (
          <g key={t}>
            <text x={q(x0 + t * cw + cw / 2)} y={y0 - 8} fontSize={12} textAnchor="middle" fontWeight={700} fill={P.ink}>
              {t + 1}
            </text>
            <rect x={q(x0 + t * cw)} y={y0} width={cw} height={36} fill={LOT_COLORS[g % LOT_COLORS.length]} stroke={P.muted} style={{ transition: "fill 250ms" }} />
            <text x={q(x0 + t * cw + cw / 2)} y={y0 + 23} fontSize={14} textAnchor="middle" fill={P.ink}>
              {v}
            </text>
            {first && (
              <>
                <text x={q(x0 + t * cw + 6)} y={y0 + 62} fontSize={12.5} fill={P.blue} fontWeight={700}>
                  {`lote ${lot}`}
                </text>
                <line x1={q(x0 + t * cw + 2)} y1={y0 + 44} x2={q(x0 + (s[g + 1] ?? n) * cw - 2)} y2={y0 + 44} stroke={P.blue} strokeWidth={2} />
              </>
            )}
          </g>
        );
      })}
      {onToggle &&
        Array.from({ length: n - 1 }, (_, k) => {
          const cut = k + 1;
          const on = s.includes(cut);
          const cx = x0 + cut * cw;
          return (
            <g
              key={`c${cut}`}
              role="button"
              tabIndex={0}
              aria-label={`Cortar entre ${cut} y ${cut + 1}`}
              aria-pressed={on}
              data-notebook-interactive="true"
              style={{ cursor: "pointer" }}
              onClick={() => onToggle(cut)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onToggle(cut);
                }
              }}
            >
              <rect x={cx - 9} y={y0 - 4} width={18} height={44} fill="transparent" />
              <line x1={cx} y1={y0 - 4} x2={cx} y2={y0 + 40} stroke={on ? P.red : P.muted} strokeWidth={on ? 3.5 : 1} strokeDasharray={on ? undefined : "3 3"} />
              <circle cx={cx} cy={y0 + 18} r={7} fill={on ? P.red : "#ffffff"} stroke={on ? P.red : P.muted} />
            </g>
          );
        })}
      <g fontSize={13}>
        <text x={x0} y={200} fill={P.ink}>{hsub(`Lanzamientos: ${cost.orders} · ${cl} € = ${cost.orders * cl} €`)}</text>
        <text x={x0} y={224} fill={P.ink}>{hsub(`Posesión: ${cost.hold} unidades·periodo · ${fmt(ch)} € = ${fmt(cost.hold * ch)} €`)}</text>
        <text x={x0} y={256} fill={P.blue} fontWeight={700}>{`Coste: ${fmt(cost.total)} €`}</text>
      </g>
    </svg>
  );
}

type State = { cuts: number[]; checked: boolean };
const INITIAL: State = { cuts: [], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.cuts) && s.cuts.every((c) => Number.isInteger(c) && c >= 1 && c < L3_CHALLENGE.nn.length);
  return ok ? { cuts: s.cuts!, checked: s.checked === true } : INITIAL;
};

const ALL = L3.nn.map((_, t) => t);
const POQ_STARTS = [0, 3, 5];
const PP1 = ppGroup([60, 20, 0, 90, 30, 50], L3.cl / L3.ch);
const PP2 = ppGroup([90, 30, 50], L3.cl / L3.ch);

export default function M03Lotes() {
  const [state, setState] = useNotebookState("pcp4-03", INITIAL, validate);
  const result = state.checked ? checkL3(state.cuts) : null;
  const solved = result?.ok === true;
  const epp = L3.cl / L3.ch;

  const pages: NotebookPage[] = [
    { title: "Lanzar o guardar", beats: 2, tutor: { doubts: M03_DOUBTS[0] } },
    { title: "POQ: periodos por pedido", beats: 2, tutor: { doubts: M03_DOUBTS[1] } },
    { title: "Partes-período", beats: 3, tutor: { doubts: M03_DOUBTS[2] } },
    { title: "Lote mínimo y múltiplos", tutor: { doubts: M03_DOUBTS[3] } },
    { title: "Cómo se calcula: POQ y partes-período", tutor: { doubts: M03_DOUBTS[4] } },
    { title: "Reto: la agrupación más barata", done: solved, tutor: { doubts: M03_DOUBTS[5] } },
  ];

  return (
    <Notebook lessonId="pcp4-03" title="Tipos de lote" level={LEVEL4} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; dos costes que tiran al revés">Lanzar o guardar</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Con <strong>lote a lote</strong> (L4L) se pide justo la neta de cada periodo: no sobra nada, pero se lanza un pedido cada vez y cada uno
                      cuesta <M tex="c_L" />.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Juntando varias netas en un lote se ahorran lanzamientos, pero lo adelantado se guarda: cuesta <M tex="c_h" /> por unidad y periodo.
                    </p>
                    <Note tone="blue">Aquí, juntar 1–3 y 4–5 baja de 250 € a 200 €.</Note>
                  </Reveal>
                </div>
                <LotStrip nn={L3.nn} starts={beat >= 1 ? POQ_STARTS : ALL} cl={L3.cl} ch={L3.ch} label="Necesidades netas de seis periodos agrupadas en lotes, con su coste" />
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; un número fijo de periodos">POQ: periodos por pedido</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      El <strong>POQ</strong> pide cada vez las netas de un número fijo de periodos. Ese número sale del lote económico dividido entre la demanda
                      media <M tex={r`\delta`} />:
                    </p>
                    <Formula tex={r`\text{POQ} = \frac{Q^*}{\delta} = \sqrt{\frac{2\,c_L}{\delta\,c_h}}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex={r`\delta = \tfrac{250}{6} = ${fmt(L3_POQ.delta).replace(",", "{,}")};\quad \sqrt{\tfrac{2 \cdot 50}{${fmt(L3_POQ.delta).replace(",", "{,}")} \cdot 1}} = ${fmt(L3_POQ.raw).replace(",", "{,}")} \to ${L3_POQ.periods}`} />
                    <p>Cada lote cubre {L3_POQ.periods} periodos desde la primera neta que no está cubierta. Los periodos sin neta también cuentan.</p>
                  </Reveal>
                </div>
                <LotStrip nn={L3.nn} starts={beat >= 1 ? POQ_STARTS : ALL} cl={L3.cl} ch={L3.ch} label="Lotes del POQ de dos periodos" />
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; se junta mientras compense">Partes-período</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      La regla <strong>partes-período</strong> (PP) va sumando lo que cuesta guardar cada neta hasta su periodo, en unidades·periodo, y la
                      compara con el punto de equilibrio:
                    </p>
                    <Formula tex={r`EPP = \frac{c_L}{c_h} = ${epp}`} />
                    <Formula tex={r`pp(1) = 0;\quad pp(k) = pp(k-1) + (k-1)\,NN_k`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Desde el periodo 1: pp = {PP1.trace.join("; ")}, y el siguiente sería 20 + 3 · 90 = 290 &gt; {epp}. El lote cubre 1–{PP1.take}.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Desde el 4: pp = {PP2.trace.join("; ")}, y el siguiente, 30 + 2 · 50 = 130 &gt; {epp}. El último periodo va solo.
                    </p>
                    <Note tone="purple">Aquí coincide con el POQ, pero no siempre: el PP mira las cantidades, el POQ solo cuenta periodos.</Note>
                  </Reveal>
                </div>
                <LotStrip nn={L3.nn} starts={beat === 0 ? ALL : beat === 1 ? [0, 3, 4, 5] : POQ_STARTS} cl={L3.cl} ch={L3.ch} label="Lotes de la regla partes-período" />
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Explicar; restricciones del proveedor">Lote mínimo y múltiplos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Muchas veces el proveedor o la máquina imponen una cantidad mínima o un múltiplo (cajas, palés, unidades pares).</p>
                  <p>
                    Se calcula la neta como siempre y después se redondea: «lote a lote, mínimo 350» pide 350 aunque falten 140; «en múltiplos de 200» pide 200,
                    400…
                  </p>
                  <Note tone="blue">Lo que sobra queda en existencias y reduce las netas de los periodos siguientes.</Note>
                </div>
                <div>
                  <Formula tex={r`RP = \max(NN;\ Q_{\min})`} />
                  <Formula tex={r`RP = m \cdot \left\lceil \tfrac{NN}{m} \right\rceil`} />
                  <p className="nb-caption">Las mismas correcciones se aplican al lote del POQ o del PP si el enunciado lo pide.</p>
                </div>
              </div>
            </>
          );
        if (page === 4)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: POQ y partes-período</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: netas de lote a lote, coste de lanzamiento y de posesión. Se piden los lotes y el coste.</p>
                  <p className="nb-caption">El enunciado dice cómo redondear el POQ (hacia arriba o al más cercano).</p>
                </div>
                <WorkedSteps
                  id="pcp4-03-calculo"
                  steps={[
                    { tex: r`\delta = \tfrac{\sum NN}{n}`, reason: "Demanda neta media del horizonte, con lote a lote." },
                    { tex: r`\text{POQ} = \sqrt{\tfrac{2\,c_L}{\delta\,c_h}}`, reason: "Periodos que cubre cada lote del POQ." },
                    { tex: r`EPP = \tfrac{c_L}{c_h};\ pp(k) = pp(k-1) + (k-1)\,NN_k`, reason: "En PP se junta mientras pp(k) no pase de EPP." },
                    { tex: r`\text{coste} = n_{\text{lotes}}\,c_L + c_h \sum \text{unidades·periodo}`, reason: "Para comparar: lanzamientos más posesión." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: la agrupación más barata</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Con <M tex={r`c_L = ${L3_CHALLENGE.cl}`} /> € y <M tex={r`c_h = ${L3_CHALLENGE.ch}`} /> € por unidad y periodo, agrupa las netas en lotes
                  con el menor coste posible.
                </p>
                <p className="nb-caption">Pulsa entre dos periodos para cortar o juntar lotes. Ojo: la regla partes-período no da aquí el mínimo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <LotStrip
                nn={L3_CHALLENGE.nn}
                starts={startsFromCuts(state.cuts)}
                cl={L3_CHALLENGE.cl}
                ch={L3_CHALLENGE.ch}
                onToggle={(cut) => setState((s) => ({ cuts: s.cuts.includes(cut) ? s.cuts.filter((c) => c !== cut) : [...s.cuts, cut], checked: false }))}
                label="Corta las netas en lotes pulsando entre dos periodos"
              />
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
