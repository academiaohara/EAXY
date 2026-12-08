"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Card } from "./piezas";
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

export default function L62Busqueda() {
  const [state, setState] = useNotebookState("tec1-62", INITIAL, validate);
  const result = state.checked ? checkSearch(state.on) : null;
  const solved = result?.ok === true;
  const list = shown(state.on);
  const query = ["energía solar", ...FILTERS.filter((_, k) => state.on[k]).map((f) => f.text)];
  const queryText = state.on[0] ? query.slice(1).join(" ") : query.join(" ");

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
    <Notebook lessonId="tec1-62" title="Búsqueda de información y fuentes fiables" level="Tecnología · 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · palabras clave y operadores">Buscar bien</PageHeading>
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
                    <Card x={240} y={50} w={340} h={40} label="energía solar fotovoltaica" color={C.curve} />
                    {beat >= 1 && <Card x={130} y={140} w={190} h={50} label={'"frase exacta"'} sub="comillas" color={C.secant} />}
                    {beat >= 1 && <Card x={350} y={140} w={190} h={50} label="−palabra" sub="la quita" color={C.derivative} />}
                    {beat >= 1 && <Card x={130} y={230} w={190} h={50} label="site:gob.es" sub="solo ese sitio" color={C.tangent} />}
                    {beat >= 1 && <Card x={350} y={230} w={190} h={50} label="filetype:pdf" sub="solo ese tipo" color={C.point} />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · quién, cuándo y para qué">Evaluar una fuente</PageHeading>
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
                    <Card x={240} y={60} w={300} h={50} label="¿quién lo publica?" sub="autor, organismo, experto" color={C.curve} />
                    <Card x={240} y={135} w={300} h={50} label="¿cuándo?" sub="fecha, si está al día" color={C.secant} />
                    <Card x={240} y={210} w={300} h={50} label="¿para qué?" sub="informar, vender, opinar" color={C.point} />
                    {beat >= 1 && <Card x={240} y={285} w={300} h={40} label="contrastar con otras fuentes" color={C.tangent} />}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Afina la búsqueda</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Para un trabajo buscas documentos en PDF sobre energía solar, sin publicidad. Añade operadores a la búsqueda hasta que solo queden esos.</p>
                <p className="nb-caption">Pulsa un operador para ponerlo o quitarlo. La lista se filtra al momento.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: operadores y resultados de una búsqueda">
                  <rect x={20} y={14} width={440} height={30} rx={15} fill="#fffef7" stroke={C.ink} />
                  <text x={36} y={34} fontSize={12} fill={C.ink}>
                    {queryText}
                  </text>
                  {FILTERS.map((f, k) => (
                    <SvgButton
                      key={f.key}
                      x={20 + k * 150}
                      y={52}
                      w={140}
                      h={26}
                      label={`${state.on[k] ? "✓ " : ""}${f.text}`}
                      aria={`${f.aria}: ${state.on[k] ? "puesto" : "quitado"}`}
                      onPress={() => setState((s) => ({ on: s.on.map((v, i) => (i === k ? !v : v)) as Filters, checked: false }))}
                      color={state.on[k] ? C.tangent : C.muted}
                    />
                  ))}
                  <text x={20} y={100} fontSize={11} fill={C.muted}>
                    {`${list.length} resultados`}
                  </text>
                  {list.map((r, k) => (
                    <g key={r.title}>
                      <rect x={20} y={108 + k * 30} width={440} height={26} rx={4} fill="#fffef7" stroke={solved ? C.tangent : `${C.muted}88`} />
                      <text x={30} y={125 + k * 30} fontSize={11} fill={C.ink}>
                        {r.title}
                      </text>
                      <text x={450} y={125 + k * 30} textAnchor="end" fontSize={10} fill={r.ad ? C.derivative : C.muted}>
                        {r.ad ? "anuncio" : r.pdf ? "PDF" : "web"}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
