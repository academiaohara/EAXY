"use client";

import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { P, q } from "./dibujo";
import { LEVEL2, StepButton } from "./agrchart";
import { DIS, DIS_TOTAL, checkDis } from "./tema2-datos";
import { G07_DOUBTS } from "./tema2-dudas";

/** Planificación de la Producción; Tema 3; 1. Sistemas jerárquicos de planificación. */

const r = String.raw;

const STAGES = ["Diseño", "Compra", "Fabricación", "Ensamble", "Envío"];
/** Estrategias de fabricación: a partir de qué etapa se trabaja con el pedido ya en la mano. */
const STRATEGIES = [
  { name: "Contra stock (MtS)", from: 4, note: "plazo muy corto" },
  { name: "Montaje a pedido (AtO)", from: 3, note: "componentes en stock" },
  { name: "Fabricación a pedido (MtO)", from: 2, note: "materias primas en stock" },
  { name: "Diseño a pedido (EtO)", from: 0, note: "plazo largo" },
];

const LEVELS = [
  { name: "Estratégica", what: "objetivos y capacidad, en dinero", span: "2 a 10 años", review: "6 a 12 meses", check: "" },
  { name: "Agregada", what: "familias; plantilla y stock", span: "6 a 18 meses", review: "15 a 30 días", check: "RRP" },
  { name: "Plan maestro", what: "productos finales", span: "3 a 18 meses", review: "1 a 4 semanas", check: "RCCP" },
  { name: "MRP y taller", what: "componentes y órdenes", span: "semanas", review: "cada día", check: "CRP" },
];

function Box({ x, y, w, h, fill, stroke, title, sub }: { x: number; y: number; w: number; h: number; fill: string; stroke: string; title: string; sub?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10} fill={fill} stroke={stroke} strokeWidth={1.6} />
      <text x={x + w / 2} y={y + (sub ? h / 2 - 3 : h / 2 + 5)} fontSize={13.5} fontWeight={700} textAnchor="middle" fill={stroke}>
        {title}
      </text>
      {sub && (
        <text x={x + w / 2} y={y + h / 2 + 15} fontSize={11.5} textAnchor="middle" fill={P.ink}>
          {sub}
        </text>
      )}
    </g>
  );
}

function Arrow({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={P.muted} strokeWidth={1.6} markerEnd="url(#g07-arrow)" />;
}

function ArrowDef() {
  return (
    <defs>
      <marker id="g07-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M0,0 L10,5 L0,10 z" fill={P.muted} />
      </marker>
    </defs>
  );
}

type State = { x: number[]; checked: boolean };
const INITIAL: State = { x: [...DIS.start], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.x) && s.x.length === DIS.items.length && s.x.every((v) => Number.isInteger(v) && v >= 0 && v <= DIS.max && v % DIS.step === 0);
  return ok ? { x: s.x!, checked: s.checked === true } : INITIAL;
};

export default function G07Jerarquia() {
  const [state, setState] = useNotebookState("pcp2-07", INITIAL, validate);
  const result = state.checked ? checkDis(state.x) : null;
  const solved = result?.ok === true;
  const move = (k: number, d: 1 | -1) =>
    setState((s) => ({ x: s.x.map((v, j) => (j === k ? Math.min(DIS.max, Math.max(0, v + d * DIS.step)) : v)), checked: false }));
  const sum = state.x.reduce((a, b) => a + b, 0);

  const pages: NotebookPage[] = [
    { title: "Planificar la producción", beats: 2, tutor: { doubts: G07_DOUBTS[0] } },
    { title: "Cuatro maneras de servir al cliente", beats: 2, tutor: { doubts: G07_DOUBTS[1] } },
    { title: "Los niveles del sistema", beats: 3, tutor: { doubts: G07_DOUBTS[2] } },
    { title: "Agregar y desagregar", beats: 2, tutor: { doubts: G07_DOUBTS[3] } },
    { title: "Cómo se calcula: desagregar un plan", tutor: { doubts: G07_DOUBTS[4] } },
    { title: "Reto: reparte el plan de la familia", done: solved, tutor: { doubts: G07_DOUBTS[5] } },
  ];

  return (
    <Notebook lessonId="pcp2-07" title="Sistemas jerárquicos de planificación" level={LEVEL2} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; repartir recursos escasos">Planificar la producción</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Planificar es repartir recursos escasos para lograr un objetivo. Un <strong>plan de producción</strong> dice cuánto fabricar de qué,
                      dónde y en qué periodos, a partir de la demanda prevista y de los recursos: obreros, máquinas, stock.
                    </p>
                    <Note tone="blue">Es un plan tentativo: se rehace cada vez que cambian la previsión o los recursos.</Note>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Decidir de una vez qué hace cada recurso en cada minuto de los próximos meses es imposible. Se divide el problema: primero se
                      decide en grande y a largo plazo, y después se va concretando.
                    </p>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Demanda y recursos entran en el plan, que dice cuánto, qué, dónde y cuándo">
                  <ArrowDef />
                  <Box x={20} y={40} w={130} h={56} fill="#cfe3f7" stroke={P.blue} title="Demanda" sub="prevista" />
                  <Box x={20} y={120} w={130} h={56} fill="#e3d3ef" stroke={P.purple} title="Recursos" sub="obreros; máquinas" />
                  <Arrow x1={150} y1={68} x2={196} y2={98} />
                  <Arrow x1={150} y1={148} x2={196} y2={118} />
                  <Box x={200} y={80} w={100} h={56} fill="#fde7c7" stroke={P.orange} title="Plan" />
                  <Arrow x1={300} y1={108} x2={336} y2={108} />
                  <Box x={340} y={68} w={124} h={80} fill="#ffffff" stroke={P.ink} title="cuánto de qué" sub="dónde y cuándo" />
                  {beat >= 1 && (
                    <g>
                      <polygon points="240,200 340,300 140,300" fill="#eef2f8" stroke={P.muted} />
                      <text x={240} y={236} fontSize={12} textAnchor="middle" fill={P.ink} fontWeight={700}>
                        agregado
                      </text>
                      <text x={240} y={292} fontSize={12} textAnchor="middle" fill={P.ink} fontWeight={700}>
                        detallado
                      </text>
                      <text x={350} y={236} fontSize={11.5} fill={P.blue}>
                        largo plazo
                      </text>
                      <text x={350} y={292} fontSize={11.5} fill={P.blue}>
                        corto plazo
                      </text>
                    </g>
                  )}
                </svg>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; dónde entra el pedido">Cuatro maneras de servir al cliente</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Lo que se hace antes de tener el pedido se hace por previsión; lo de después, contra el pedido, y es lo que espera el cliente.
                    </p>
                    <p>
                      <strong>Contra stock</strong> (MtS) el producto ya está hecho: se sirve enseguida. <strong>Montaje a pedido</strong> (AtO) guarda
                      componentes estándar y monta lo que el cliente elige: coches, ordenadores.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>Fabricación a pedido</strong> (MtO) solo guarda materias primas. Aparece la <strong>cartera de pedidos</strong> (backlog): lo
                      recibido y aún no servido. <strong>Diseño a pedido</strong> (EtO) empieza por diseñar: un puente.
                    </p>
                    <Note tone="purple">En MtS se amortigua con stock; en MtO, con cartera de pedidos.</Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Etapas que se hacen por previsión y contra pedido en cuatro estrategias">
                  {STAGES.map((s, j) => (
                    <text key={s} x={q(150 + j * 64 + 30)} y={30} fontSize={10.5} textAnchor="middle" fill={P.muted}>
                      {s}
                    </text>
                  ))}
                  {STRATEGIES.map((st, k) => {
                    const y = 46 + k * 66;
                    const shown = beat >= 1 || k < 2;
                    return (
                      <g key={st.name} opacity={shown ? 1 : 0.15}>
                        <text x={10} y={y + 18} fontSize={11.5} fontWeight={700} fill={P.ink}>
                          {st.name.split(" (")[0]}
                        </text>
                        <text x={10} y={y + 34} fontSize={11} fill={P.muted}>
                          {`(${st.name.split(" (")[1]}`}
                        </text>
                        {STAGES.map((s, j) => (
                          <rect key={s} x={150 + j * 64} y={y} width={60} height={30} rx={4} fill={j >= st.from ? "#fde7c7" : "#e3e6ec"} stroke={j >= st.from ? P.orange : P.muted} />
                        ))}
                        <polygon points={`${150 + st.from * 64 - 2},${y - 6} ${150 + st.from * 64 + 6},${y - 6} ${150 + st.from * 64 + 2},${y + 2}`} fill={P.red} />
                        <text x={150 + 5 * 64 - 4} y={y + 47} fontSize={10.5} textAnchor="end" fill={P.orange}>
                          {st.note}
                        </text>
                      </g>
                    );
                  })}
                  <rect x={150} y={308} width={12} height={10} fill="#e3e6ec" stroke={P.muted} />
                  <text x={166} y={317} fontSize={10.5} fill={P.ink}>
                    por previsión
                  </text>
                  <rect x={260} y={308} width={12} height={10} fill="#fde7c7" stroke={P.orange} />
                  <text x={276} y={317} fontSize={10.5} fill={P.ink}>
                    contra pedido
                  </text>
                </svg>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; de arriba abajo">Los niveles del sistema</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      En un <strong>sistema jerárquico</strong> cada nivel decide dentro del marco que le deja el de arriba, con más detalle y menos
                      horizonte.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cuanto más abajo, más corto el horizonte y más a menudo se revisa el plan.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Cada plan se comprueba con la capacidad a su nivel: recursos globales (RRP), centros críticos (RCCP) y todos los centros con los
                      componentes (CRP).
                    </p>
                    <Note tone="blue">Si la comprobación falla, se corrige ese plan o se devuelve el problema al nivel de arriba.</Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Niveles de planificación con su horizonte, revisión y comprobación de capacidad">
                  <text x={14} y={22} fontSize={11} fill={P.muted}>
                    nivel
                  </text>
                  {beat >= 1 && (
                    <>
                      <text x={290} y={22} fontSize={11} textAnchor="middle" fill={P.muted}>
                        horizonte
                      </text>
                      <text x={375} y={22} fontSize={11} textAnchor="middle" fill={P.muted}>
                        se revisa
                      </text>
                    </>
                  )}
                  {beat >= 2 && (
                    <text x={446} y={22} fontSize={11} textAnchor="middle" fill={P.muted}>
                      capacidad
                    </text>
                  )}
                  {LEVELS.map((l, k) => {
                    const y = 34 + k * 70;
                    return (
                      <g key={l.name}>
                        <rect x={8 + k * 10} y={y} width={232 - k * 20} height={58} rx={8} fill={["#e3d3ef", "#cfe3f7", "#fde7c7", "#b9e0c2"][k]} stroke={P.muted} />
                        <text x={20 + k * 10} y={y + 24} fontSize={13.5} fontWeight={700} fill={P.ink}>
                          {l.name}
                        </text>
                        <text x={20 + k * 10} y={y + 43} fontSize={11.5} fill={P.ink}>
                          {l.what}
                        </text>
                        {beat >= 1 && (
                          <>
                            <text x={290} y={y + 34} fontSize={12} textAnchor="middle" fill={P.blue}>
                              {l.span}
                            </text>
                            <text x={375} y={y + 34} fontSize={12} textAnchor="middle" fill={P.blue}>
                              {l.review}
                            </text>
                          </>
                        )}
                        {beat >= 2 && l.check && (
                          <text x={446} y={y + 34} fontSize={13} textAnchor="middle" fill={P.orange} fontWeight={700}>
                            {l.check}
                          </text>
                        )}
                      </g>
                    );
                  })}
                </svg>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Explicar; tipos, familias y artículos">Agregar y desagregar</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Los artículos se agrupan en <strong>familias</strong> (mismo proceso y preparación) y las familias en <strong>tipos</strong> (costes y
                      temporada parecidos). Arriba se planifica por tipos o familias; abajo, por artículos.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Ventajas: el problema es más pequeño, cada nivel decide con la información que tiene y la previsión de una familia se equivoca menos que la de cada artículo, porque los errores se compensan.</p>
                    <Note tone="purple">
                      Después hay que <strong>desagregar</strong>: repartir el plan de la familia entre sus artículos sin pasarse ni quedarse corto.
                    </Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Árbol de un tipo con dos familias y cinco artículos">
                  <ArrowDef />
                  <Box x={170} y={20} w={140} h={44} fill="#e3d3ef" stroke={P.purple} title="Tipo" sub="agua embotellada" />
                  {[
                    { x: 50, t: "Familia 1", s: "botella 1,5 l", items: 3 },
                    { x: 290, t: "Familia 2", s: "botella 0,5 l", items: 2 },
                  ].map((f, k) => (
                    <g key={f.t}>
                      <Arrow x1={240} y1={64} x2={f.x + 70} y2={116} />
                      <Box x={f.x} y={120} w={140} h={44} fill={beat >= 1 ? "#fde7c7" : "#cfe3f7"} stroke={beat >= 1 ? P.orange : P.blue} title={f.t} sub={f.s} />
                      {Array.from({ length: f.items }, (_, j) => {
                        const ix = k === 0 ? 20 + j * 76 : 280 + j * 90;
                        return (
                          <g key={j}>
                            <Arrow x1={f.x + 70} y1={164} x2={ix + 34} y2={226} />
                            <Box x={ix} y={230} w={68} h={40} fill="#ffffff" stroke={P.ink} title={`Art. ${k * 3 + j + 1}`} />
                          </g>
                        );
                      })}
                    </g>
                  ))}
                  {beat >= 1 && (
                    <text x={240} y={302} fontSize={12} textAnchor="middle" fill={P.orange} fontWeight={600}>
                      la previsión se hace por familia
                    </text>
                  )}
                </svg>
              </div>
            </>
          );
        if (page === 4)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: desagregar un plan</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: lo que el plan agregado da a la familia en un periodo y la previsión de cada artículo.</p>
                  <p className="nb-caption">
                    Es el reparto más sencillo; los métodos de desagregación (como el de Hax y Meal) añaden stock, lotes y preparaciones.
                  </p>
                  <Formula tex={r`x_i = X \cdot \tfrac{d_i}{\sum_j d_j}`} />
                </div>
                <WorkedSteps
                  id="pcp2-07-calculo"
                  steps={[
                    { tex: r`X`, reason: "Cantidad de la familia en el periodo, que sale del plan agregado." },
                    { tex: r`D = \textstyle\sum_j d_j`, reason: "Previsión de la familia: suma de la de sus artículos." },
                    { tex: r`x_i = X \cdot d_i / D`, reason: "Cada artículo, en proporción a su previsión." },
                    { tex: r`\textstyle\sum_i x_i = X`, reason: "Se comprueba que el reparto cuadra con el plan." },
                  ]}
                />
              </div>
            </>
          );
        const BAR = { x: 80, y: 40, h: 200, w: 70, gap: 50 };
        const H = (v: number) => (v / DIS.max) * BAR.h;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: reparte el plan de la familia</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  El plan agregado da {DIS.family} unidades a una familia cuya previsión suma {DIS_TOTAL}. Repártelas entre sus artículos en proporción a la
                  previsión de cada uno.
                </p>
                <p className="nb-caption">
                  Cambia cada barra con «−» y «+», de {DIS.step} en {DIS.step}. El contorno gris es la previsión del artículo.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Barras de lo planificado para cada artículo frente a su previsión">
                <line x1={60} y1={BAR.y + BAR.h} x2={450} y2={BAR.y + BAR.h} stroke={P.ink} strokeWidth={1.4} />
                {DIS.items.map((it, k) => {
                  const x = BAR.x + k * (BAR.w + BAR.gap);
                  const v = state.x[k]!;
                  return (
                    <g key={it.name}>
                      <rect x={x} y={q(BAR.y + BAR.h - H(it.demand))} width={BAR.w} height={q(H(it.demand))} fill="none" stroke={P.muted} strokeDasharray="5 4" />
                      <rect x={x + 8} y={q(BAR.y + BAR.h - H(v))} width={BAR.w - 16} height={q(H(v))} fill="#a9cbef" stroke={P.blue} />
                      <text x={x + BAR.w / 2} y={q(BAR.y + BAR.h - H(v)) - 6} fontSize={13} textAnchor="middle" fontWeight={700} fill={P.blue}>
                        {v}
                      </text>
                      <text x={x + BAR.w / 2} y={BAR.y + BAR.h + 16} fontSize={12} textAnchor="middle" fill={P.ink}>
                        {it.name}
                      </text>
                      <text x={x + BAR.w / 2} y={BAR.y + BAR.h + 31} fontSize={11} textAnchor="middle" fill={P.muted}>
                        {`previsión ${it.demand}`}
                      </text>
                      <StepButton cx={x + 16} cy={BAR.y + BAR.h + 52} sign={-1} label={`${it.name}: ${DIS.step} menos`} onPress={() => move(k, -1)} />
                      <StepButton cx={x + BAR.w - 16} cy={BAR.y + BAR.h + 52} sign={1} label={`${it.name}: ${DIS.step} más`} onPress={() => move(k, 1)} />
                    </g>
                  );
                })}
                <text x={450} y={24} fontSize={13.5} textAnchor="end" fontWeight={700} fill={sum === DIS.family ? P.green : P.red}>
                  {`suma ${sum} de ${DIS.family}`}
                </text>
                <text x={60} y={24} fontSize={12} fill={P.muted}>
                  <tspan>unidades del periodo</tspan>
                </text>
              </svg>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

