"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { ChallengeSheet, Lienzo, T, TheorySheet, index } from "../tec3/hoja";
import { Caption, SpecRow, TrayCard } from "../tec3/piezas";
import { Fila, mark } from "../tec4/fila";
import { Caja } from "./proyecto";

/** Tecnología e Ingeniería I · 01 Proyectos · 2. Investigación y búsqueda de soluciones. */

/** Lo que dice cada fuente sobre la carga que aguanta una escuadra (kg). */
export const SOURCES = [
  { name: "Ficha del fabricante; 40 kg", sub: "2025; ensayo según norma", kg: 40, color: TPAL.blueprint },
  { name: "Tienda en línea; 40 kg", sub: "«datos de la ficha del fabricante»", kg: 40, color: TPAL.steelMid },
  { name: "Informe de laboratorio; 52 kg", sub: "2024; diez escuadras, con método", kg: 52, color: TPAL.ok },
  { name: "Vídeo; 90 kg", sub: "una prueba, sin decir cómo", kg: 90, color: TPAL.copperMid },
  { name: "Foro; 70 kg", sub: "anónimo y sin fecha", kg: 70, color: TPAL.steelDark },
] as const;
export const LOAD = 100;
export const SAFETY = 1.5;
export const TARGET = LOAD * SAFETY;
export const COUNTS = [2, 3, 4, 5, 6] as const;
export type Shelf = { used: boolean[]; count: number };
/** Dato prudente: el menor de las fuentes elegidas. */
export const prudent = (used: boolean[]) => Math.min(...SOURCES.filter((_, k) => used[k]).map((s) => s.kg));

export function checkShelf({ used, count }: Shelf) {
  const units = COUNTS[count];
  if (!used.some(Boolean)) return { ok: false, message: "No has elegido ninguna fuente. ¿De dónde sale el dato?" };
  if (used[3]) return { ok: false, message: "El vídeo no explica cómo se midió. No se puede repetir ni comparar." };
  if (used[4]) return { ok: false, message: "En el foro no hay autor, fecha ni ensayo. Nadie responde de ese dato." };
  if (used[1]) return { ok: false, message: used[0] ? "La tienda copia la ficha: tienes el mismo dato dos veces, no dos fuentes." : "La tienda copia la ficha del fabricante. Ve a la fuente original." };
  if (!used[0] || !used[2]) return { ok: false, message: "Con una sola fuente no puedes contrastar. Busca otra independiente." };
  const kg = prudent(used);
  if (units * kg < TARGET) return { ok: false, message: `Con el dato más prudente, ${units} escuadras aguantan ${units * kg} kg. Hacen falta ${TARGET} kg.` };
  if ((units - 1) * kg >= TARGET) return { ok: false, message: `Aguantan ${units * kg} kg, pero con una escuadra menos ya bastaba.` };
  return { ok: true, message: `Dos fuentes independientes y el dato más bajo: ${units}\u00a0·\u00a0${kg}\u00a0=\u00a0${units * kg}\u00a0kg, por encima de los ${TARGET} kg.` };
}

type State = Shelf & { checked: boolean };
const INITIAL: State = { used: SOURCES.map(() => false), count: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { used: SOURCES.map((_, k) => Array.isArray(s.used) && s.used[k] === true), count: index(s.count, COUNTS.length, 0), checked: s.checked === true };
};

function SearchScene({ beat }: { beat: number }) {
  const rows = [
    ["antecedentes", "quién lo intentó antes"],
    ["productos", "precio y puntos débiles"],
    ["normas y patentes", "qué obliga y qué está protegido"],
    ["datos técnicos", "cargas, consumos, medidas"],
  ] as const;
  return (
    <Lienzo label={beat === 0 ? "Cuatro cosas que se investigan" : "La investigación termina en una comparativa"}>
      {() => (
        <>
          {rows.map(([a, b], k) => (
            <g key={a}>
              <Caja x={16} y={14 + k * 54} w={164} h={40} text={a} tone="blue" size={17} />
              <T x={196} y={40 + k * 54} size={17} bold anchor="start">
                {b}
              </T>
            </g>
          ))}
          {beat >= 1 && (
            <g>
              <Flecha x1={240} y1={226} x2={240} y2={252} width={2.6} />
              <Caja x={96} y={258} w={288} h={46} text="comparativa para decidir" tone="ok" size={18} />
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function CrossScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Dos páginas que copian el mismo dato" : "Dos ensayos distintos que llegan a un dato parecido"}>
      {() => (
        <>
          <Caja x={28} y={28} w={120} text="ensayo A" tone="blue" size={17} />
          <Flecha x1={152} y1={42} x2={196} y2={38} width={2.4} />
          <Flecha x1={152} y1={58} x2={196} y2={92} width={2.4} />
          <Caja x={202} y={18} w={104} h={38} text="ficha" sub={undefined} size={17} />
          <Caja x={202} y={76} w={104} h={38} text="tienda" size={17} />
          <T x={392} y={64} size={17} bold color={TPAL.warn}>
            una sola fuente
          </T>
          {beat >= 1 && (
            <g>
              <path d="M20,146 H460" stroke={TPAL.panelBorder} strokeWidth={1.6} />
              <Caja x={28} y={176} w={120} text="ensayo A" tone="blue" size={17} />
              <Caja x={28} y={246} w={120} text="ensayo B" tone="accent" size={17} />
              <Flecha x1={152} y1={198} x2={196} y2={198} width={2.4} />
              <Flecha x1={152} y1={268} x2={196} y2={268} width={2.4} />
              <Caja x={202} y={178} w={104} h={38} text="ficha" size={17} />
              <Caja x={202} y={248} w={104} h={38} text="informe" size={17} />
              <T x={392} y={238} size={17} bold color={TPAL.ok}>
                dato contrastado
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function PatentScene({ beat }: { beat: number }) {
  const px = (y: number) => q(40 + (y - 2008) * 16.5);
  return (
    <Lienzo label={beat === 0 ? "Una patente pedida en 2010 da la exclusiva hasta 2030" : "Desde 2030 cualquiera puede usar la invención"}>
      {() => (
        <>
          <Flecha x1={30} y1={190} x2={462} y2={190} width={2.4} />
          <rect x={px(2010)} y={132} width={q(px(2030) - px(2010))} height={44} rx={5} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={2.2} />
          <T x={(px(2010) + px(2030)) / 2} y={160} size={18} bold color={TPAL.accent}>
            exclusiva; 20 años
          </T>
          {[2010, 2030].map((y) => (
            <g key={y}>
              <path d={`M${px(y)},184 V196`} stroke={TPAL.ink} strokeWidth={2.2} />
              <T x={px(y)} y={216} size={17} bold>
                {String(y)}
              </T>
            </g>
          ))}
          <Flecha x1={px(2010)} y1={90} x2={px(2010)} y2={126} color={TPAL.blueprint} width={2.4} />
          <T x={px(2010) - 12} y={78} size={16} bold anchor="start" color={TPAL.blueprint}>
            se pide y se publica cómo funciona
          </T>
          {beat >= 1 && (
            <g>
              <rect x={px(2030)} y={132} width={46} height={44} rx={5} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={2.2} />
              <T x={456} y={256} size={18} bold anchor="end" color={TPAL.ok}>
                dominio público; la puede usar cualquiera
              </T>
              <Flecha x1={px(2030) + 36} y1={238} x2={px(2030) + 36} y2={182} color={TPAL.ok} width={2.4} />
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function ShelfScene({ state, onChange }: { state: State; onChange: (s: Shelf) => void }) {
  const { used, count, checked } = state;
  const units = COUNTS[count];
  const ok = checked && checkShelf(state).ok;
  const honest = used[0] && used[2] && !used[1] && !used[3] && !used[4];
  const kg = used.some(Boolean) ? units * prudent(used) : 0;
  return (
    <Lienzo label={`Estantería con ${units} escuadras; fuentes elegidas: ${SOURCES.filter((_, k) => used[k]).map((s) => s.name).join(", ") || "ninguna"}`}>
      {() => (
        <>
          <Caption x={12} y={26} text="La estantería" />
          <rect x={10} y={34} width={226} height={132} rx={8} fill={TPAL.stoneLight} stroke={TPAL.panelBorder} strokeWidth={1.4} />
          <rect x={86} y={58} width={74} height={46} rx={3} fill={TPAL.copperLight} stroke={TPAL.copperDark} strokeWidth={2} />
          <T x={123} y={87} size={16} bold color={TPAL.copperDark}>
            100 kg
          </T>
          <rect x={22} y={104} width={202} height={9} fill={TPAL.woodMid} stroke={TPAL.woodStroke} strokeWidth={1.8} />
          {Array.from({ length: units }, (_, k) => {
            const x = q(34 + (k * 178) / (units - 1));
            return (
              <g key={k} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={1.4}>
                <rect x={x - 5} y={113} width={10} height={34} rx={2} />
                <circle cx={x} cy={121} r={1.8} fill={TPAL.steelStroke} />
                <circle cx={x} cy={139} r={1.8} fill={TPAL.steelStroke} />
              </g>
            );
          })}
          <Fila x={10} w={226} y={188} title="Escuadras" name="escuadras" options={COUNTS.map(String)} active={count} onPick={(k) => onChange({ used, count: k })} />
          <SpecRow x={10} y={232} w={226} label="dos fuentes independientes" value={checked ? (honest ? "sí" : "no") : "sin probar"} status={mark(checked, honest)} />
          <SpecRow x={10} y={258} w={226} label="aguanta 150 kg" value={checked ? `${kg} kg` : "sin probar"} status={mark(checked, honest && kg >= TARGET)} />
          {checked && <Badge x={123} y={300} text={ok ? "estantería segura" : "así no se monta"} tone={ok ? "ok" : "warn"} />}
          <Caption x={256} y={26} text="Lo que aguanta una escuadra" />
          {SOURCES.map((s, k) => (
            <TrayCard key={s.name} x={256} y={34 + k * 46} w={212} h={38} title={s.name} sub={s.sub} swatch={s.color} active={used[k]} label={`fuente: ${s.name}`} onPress={() => onChange({ used: used.map((v, i) => (i === k ? !v : v)), count })} />
          ))}
        </>
      )}
    </Lienzo>
  );
}

export default function L02Fuentes() {
  const [state, setState] = useNotebookState("tec1b-02", INITIAL, validate);
  const result = state.checked ? checkShelf(state) : null;
  const pages: NotebookPage[] = [
    { title: "Qué se investiga", beats: 2, tutor: { say: ["Una lista de enlaces no basta. Lo que ayuda a decidir es una comparación."] } },
    { title: "Contrastar un dato", beats: 2, tutor: { say: ["Antes de contar dos fuentes, mira de dónde sacó cada una el dato."], doubts: [{ id: "fiable", label: "¿Cuándo es fiable una fuente?", message: "Cuando sabes quién la firma, de qué fecha es y cómo se midió el dato. Una norma, una ficha técnica o un artículo revisado suelen cumplirlo." }] } },
    { title: "Lo que enseña una patente", beats: 2, tutor: { say: ["A cambio de la exclusiva, el titular tiene que explicar cómo funciona su invención."], doubts: [{ id: "idea", label: "¿Se puede patentar una idea?", message: "Una idea abstracta, no. Se patenta una solución técnica concreta, nueva y que se pueda fabricar o usar en la industria." }] } },
    { title: "Un dato para fiarse", done: result?.ok === true, tutor: { say: ["Lee la letra pequeña de cada fuente antes de elegirla."], doubts: [{ id: "pista", label: "Dame una pista", message: "Quédate con las dos fuentes que explican cómo midieron y no se copian. Calcula con el valor más bajo." }] } },
  ];
  return (
    <Notebook lessonId="tec1b-02" title="Investigar antes de diseñar" level="Tecnología e Ingeniería I; 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; investigación previa"
              title="Qué se investiga"
              beat={beat}
              steps={[
                <p key="a">Antes de diseñar se busca lo que ya existe. Así no se repite trabajo y se descubre qué falla en las soluciones actuales.</p>,
                <p key="b">El resultado es una <strong>comparativa</strong> con los mismos criterios para todas las opciones.</p>,
              ]}
            >
              <SearchScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; fuentes"
              title="Contrastar un dato"
              beat={beat}
              steps={[
                <p key="a">Dos páginas pueden repetir el mismo dato porque una lo copió de la otra. Eso cuenta como una sola fuente.</p>,
                <p key="b">Un dato está <strong>contrastado</strong> cuando lo respaldan fuentes <strong>independientes</strong>, cada una con su propia medida.</p>,
              ]}
            >
              <CrossScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; propiedad industrial"
              title="Lo que enseña una patente"
              beat={beat}
              steps={[
                <p key="a">Una <strong>patente</strong> da la exclusiva de una invención durante un máximo de 20 años. A cambio, se publica cómo funciona.</p>,
                <Note key="b" tone="blue">Cuando caduca, cualquiera puede fabricarla. Mientras está vigente, se puede leer y aprender de ella.</Note>,
              ]}
            >
              <PatentScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="una estantería segura"
            title="Un dato para fiarse"
            lead={<>La estantería cargará 100&nbsp;kg. Con un margen de 1,5 hay que calcularla para 100&nbsp;·&nbsp;1,5&nbsp;=&nbsp;150&nbsp;kg.</>}
            hint="Elige las fuentes en las que te basas y pon las escuadras justas. Cada escuadra soporta la misma parte de la carga."
            action="Revisar el cálculo"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <ShelfScene state={state} onChange={(s) => setState({ ...s, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
