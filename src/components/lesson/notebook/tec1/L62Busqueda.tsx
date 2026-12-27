"use client";

import type { Dispatch, SetStateAction } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { Badge, CadBackdrop, TPAL, TecDefs, useTecId } from "./dibujo-tec";
import { SvgButton } from "./robot";

/** Tecnología 1.º ESO · 09 Digitalización del entorno personal · 4. Búsqueda de información y fuentes fiables. */

/** Resultados de la búsqueda energía solar: frase exacta, si es anuncio y si es PDF. */
export const RESULTS = [
  { title: "¡Oferta! Paneles de energía solar baratos", phrase: true, ad: true, pdf: false, good: false },
  { title: "Informe: la energía solar en España", phrase: true, ad: false, pdf: true, good: true },
  { title: "La energía del sol y el agua caliente", phrase: false, ad: false, pdf: false, good: false },
  { title: "Apuntes de energía solar fotovoltaica", phrase: true, ad: false, pdf: true, good: true },
  { title: "Catálogo con oferta de placas de energía solar", phrase: true, ad: true, pdf: true, good: false },
  { title: "Solar, un barrio de Madrid: energía y agua", phrase: false, ad: false, pdf: true, good: false },
  { title: "Blog: mi casa con energía solar", phrase: true, ad: false, pdf: false, good: false },
] as const;
export const FILTERS = [
  { key: "phrase", text: "\"energía solar\"", aria: "frase exacta" },
  { key: "ad", text: "−oferta", aria: "excluir oferta" },
  { key: "pdf", text: "filetype:pdf", aria: "solo PDF" },
] as const;

type Filters = [boolean, boolean, boolean];
export const shown = ([phrase, noAd, pdf]: readonly boolean[]) => RESULTS.filter((r) => (!phrase || r.phrase) && (!noAd || !r.ad) && (!pdf || r.pdf));

type State = { on: Filters; checked: boolean };
const INITIAL: State = { on: [false, false, false], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.on) && s.on.length === 3 && s.on.every((v) => typeof v === "boolean");
  return { on: ok ? (s.on as Filters) : INITIAL.on, checked: s.checked === true };
};

export function checkSearch(on: readonly boolean[]) {
  const list = shown(on);
  const bad = list.filter((r) => !r.good);
  if (bad.length === 0) return { ok: true, message: "Conseguido: quedan solo los dos documentos en PDF sobre energía solar, sin anuncios." };
  const first = bad[0];
  const why = first.ad ? "es publicidad" : !first.phrase ? "no habla de «energía solar»" : "no es un documento PDF";
  return { ok: false, message: `Aún aparecen ${list.length} resultados. «${first.title}» ${why}.` };
}

function L62Body({
  page,
  beat,
  state,
  setState,
}: {
  page: number;
  beat: number;
  state: State;
  setState: Dispatch<SetStateAction<State>>;
}) {
  const id = useTecId();

  if (page === 0) {
    const ops = [
      { label: '"frase exacta"', sub: "comillas", tone: "accent" as const, x: 28, y: 122 },
      { label: "−palabra", sub: "la quita", tone: "warn" as const, x: 250, y: 122 },
      { label: "site:gob.es", sub: "solo ese sitio", tone: "ok" as const, x: 28, y: 212 },
      { label: "filetype:pdf", sub: "solo ese tipo", tone: "blue" as const, x: 250, y: 212 },
    ];
    return (
      <>
        <PageHeading eyebrow="Explicar; palabras clave y operadores">Buscar bien</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Pocas palabras y específicas: «energía solar fotovoltaica» mejor que «cosas de energía».</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Operadores: comillas para una frase exacta, el signo menos para quitar una palabra, «site:» para un sitio y «filetype:pdf» para un tipo de archivo.</p>
              <Note tone="blue">Anota la fuente de cada dato para poder citarla.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Operadores de búsqueda">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="CONSULTAS Y OPERADORES DE BÚSQUEDA" />

              {/* Barra de búsqueda */}
              <rect x={28} y={50} width={424} height={42} rx={21} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.6} />
              <circle cx={54} cy={71} r={8} fill="none" stroke={TPAL.blueprint} strokeWidth={2} />
              <line x1={60} y1={77} x2={66} y2={83} stroke={TPAL.blueprint} strokeWidth={2} strokeLinecap="round" />
              <text x={246} y={76} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={TPAL.blueprintDark}>
                energía solar fotovoltaica
              </text>

              {beat >= 1 &&
                ops.map((op) => (
                  <g key={op.label}>
                    <rect x={op.x} y={op.y} width={202} height={74} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
                    <Badge x={op.x + 101} y={op.y + 28} text={op.label} tone={op.tone} w={156} />
                    <text x={op.x + 101} y={op.y + 56} textAnchor="middle" fontSize={11} fontWeight={600} fill={TPAL.muted}>
                      {op.sub}
                    </text>
                  </g>
                ))}
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 1) {
    const checks = [
      { q: "¿quién lo publica?", sub: "autor, organismo, experto", tone: "blue" as const, y: 48 },
      { q: "¿cuándo?", sub: "fecha, si está al día", tone: "accent" as const, y: 112 },
      { q: "¿para qué?", sub: "informar, vender, opinar", tone: "warn" as const, y: 176 },
    ];
    return (
      <>
        <PageHeading eyebrow="Explicar; quién, cuándo y para qué">Evaluar una fuente</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Antes de fiarte, mira quién lo publica (y si es experto), cuándo (si está al día) y con qué intención: informar, vender u opinar.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Contrasta: si otros medios fiables no cuentan lo mismo, desconfía. Reenviar un bulo también es difundirlo.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tres preguntas para evaluar una fuente">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="CRITERIOS DE FIABILIDAD DE UNA FUENTE" />

              {checks.map((c) => (
                <g key={c.q}>
                  <rect x={28} y={c.y} width={424} height={54} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
                  <Badge x={126} y={c.y + 27} text={c.q} tone={c.tone} w={164} />
                  <text x={324} y={c.y + 31} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={TPAL.muted}>
                    {c.sub}
                  </text>
                </g>
              ))}

              {beat >= 1 && (
                <g>
                  <rect x={28} y={244} width={424} height={48} rx={8} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.4} />
                  <text x={240} y={272} textAnchor="middle" fontSize={13} fontWeight={700} fill={TPAL.ok}>
                    ✓ contrastar con otras fuentes
                  </text>
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  const result = state.checked ? checkSearch(state.on) : null;
  const solved = result?.ok === true;
  const list = shown(state.on);
  const query = ["energía solar", ...FILTERS.filter((_, k) => state.on[k]).map((f) => f.text)];
  const queryText = state.on[0] ? query.slice(1).join(" ") : query.join(" ");

  return (
    <>
      <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Afina la búsqueda</PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">Para un trabajo buscas documentos en PDF sobre energía solar, sin publicidad. Añade operadores a la búsqueda hasta que solo queden esos.</p>
          <p className="nb-caption">Pulsa un operador para ponerlo o quitarlo. La lista se filtra al momento.</p>
          <div className="nb-controls" data-notebook-interactive>
            <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
          </div>
          <Feedback result={result} />
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: operadores y resultados de una búsqueda">
            <TecDefs id={id} />
            <CadBackdrop id={id} title="BUSCADOR CON OPERADORES" />

            {/* Barra de búsqueda */}
            <rect x={20} y={36} width={440} height={28} rx={14} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.5} />
            <text x={34} y={54} fontSize={11.5} fontWeight={600} fill={TPAL.ink}>
              {queryText}
            </text>

            {/* Botones de operadores */}
            {FILTERS.map((f, k) => (
              <SvgButton
                key={f.key}
                x={20 + k * 150}
                y={70}
                w={140}
                h={24}
                label={`${state.on[k] ? "✓ " : ""}${f.text}`}
                aria={`${f.aria}: ${state.on[k] ? "puesto" : "quitado"}`}
                onPress={() => setState((s) => ({ on: s.on.map((v, i) => (i === k ? !v : v)) as Filters, checked: false }))}
                color={state.on[k] ? TPAL.ok : TPAL.muted}
              />
            ))}

            <Badge x={74} y={108} text={`${list.length} resultados`} tone="neutral" w={106} />

            {/* Resultados filtrados */}
            {list.map((r, k) => (
              <g key={r.title}>
                <rect
                  x={20}
                  y={122 + k * 27}
                  width={440}
                  height={23}
                  rx={5}
                  fill="#ffffff"
                  stroke={solved ? TPAL.ok : r.ad ? TPAL.warn : TPAL.panelBorder}
                  strokeWidth={solved ? 1.4 : 1}
                />
                <text x={30} y={137 + k * 27} fontSize={10.5} fontWeight={500} fill={TPAL.ink}>
                  {r.title}
                </text>
                <text x={450} y={137 + k * 27} textAnchor="end" fontSize={9.5} fontWeight={700} fill={r.ad ? TPAL.warn : r.pdf ? TPAL.blueprint : TPAL.muted}>
                  {r.ad ? "anuncio" : r.pdf ? "PDF" : "web"}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>
    </>
  );
}

export default function L62Busqueda() {
  const [state, setState] = useNotebookState("tec1-62", INITIAL, validate);
  const solved = state.checked && checkSearch(state.on).ok;

  const pages: NotebookPage[] = [
    {
      title: "Buscar bien",
      beats: 2,
      tutor: {
        say: ["Una buena búsqueda empieza por pocas palabras clave y bien elegidas."],
        doubts: [{ id: "primero", label: "¿El primer resultado es el mejor?", message: "No: arriba suelen ir anuncios, y el orden lo decide un algoritmo, no la calidad." }],
      },
    },
    {
      title: "Evaluar una fuente",
      beats: 2,
      tutor: {
        say: ["Encontrar información no basta: hay que decidir si es fiable."],
        doubts: [{ id: "bulo", label: "¿Cómo detecto un bulo?", message: "Titular alarmista, sin autor ni fecha, y ningún medio fiable cuenta lo mismo. Si dudas, no lo compartas." }],
      },
    },
    {
      title: "Afina la búsqueda",
      done: solved,
      tutor: {
        say: ["Cada operador quita un tipo de resultado que no quieres."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Mira el resultado que sobra: ¿es un anuncio, no habla de energía solar o no es un PDF?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-62" title="Búsqueda de información y fuentes fiables" level="Tecnología; 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => <L62Body page={page} beat={beat} state={state} setState={setState} />}
    </Notebook>
  );
}
