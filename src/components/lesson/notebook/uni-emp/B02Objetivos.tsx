"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Flecha, Hoja, Icono, Leccion, T, esLista, levelEmpresa, pulsable, tinte, type TipoIcono } from "./dibujo";
import { GRUPOS_2, LADOS, NADA, checkR2, renglones } from "./tema2";
import { B02_DOUBTS } from "./tema2-dudas";

/** Empresa; Tema 2; 2. Objetivos de la empresa, grupos de interés y responsabilidad social corporativa. */

type State = { l: string[]; checked: boolean };
const INITIAL: State = { l: GRUPOS_2.map(() => NADA), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return esLista(s.l, GRUPOS_2.length, LADOS) ? { l: s.l, checked: s.checked === true } : INITIAL;
};

const ENFOQUES = [
  { t: "directivo", n: "Clásico", a: "manda el empresario", b: "beneficio = ingresos − gastos", c: CAL.f },
  { t: "familia", n: "Grupos de interés", a: "cada grupo quiere algo distinto", b: "pesa más quien tiene más poder", c: CAL.p },
  { t: "monedas", n: "Creación de valor", a: "que crezca la riqueza de todos", b: "y después repartirla", c: CAL.ok },
] as const;

function EnfoquesFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Tres enfoques sobre el objetivo de la empresa">
      {ENFOQUES.slice(0, beat + 1).map((e, k) => {
        const y = 10 + k * 103;
        return (
          <g key={e.n}>
            <rect x={13} y={y + 4} width={460} height={92} rx={10} fill="#dbe3ec" />
            <rect x={10} y={y} width={460} height={92} rx={10} fill={tinte(e.c)} stroke={e.c} strokeWidth={1.7} />
            <Icono t={e.t} x={62} y={y + 46} s={1.25} />
            <T x={118} y={y + 32} size={23} bold anchor="start" color={e.c}>{e.n}</T>
            <T x={118} y={y + 56} size={19} anchor="start">{e.a}</T>
            <T x={118} y={y + 79} size={19} anchor="start" color={CAL.muted}>{e.b}</T>
          </g>
        );
      })}
    </Hoja>
  );
}

const DENTRO: [TipoIcono, string, number][] = [["monedas", "dueños", 122], ["directivo", "directivos", 178], ["operario", "empleados", 234]];
const FUERA: [TipoIcono, string, number, number][] = [
  ["carrito", "clientes", 60, 60], ["camion", "proveedores", 60, 160], ["banco", "bancos", 60, 260],
  ["casa", "vecinos", 420, 60], ["estado", "Administración", 420, 160], ["campo", "medio ambiente", 420, 260],
];

function GruposFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Grupos de interés internos y externos de una empresa">
      <rect x={154} y={56} width={172} height={216} rx={14} fill={CAL.fTint} stroke={CAL.f} strokeWidth={1.8} />
      <T x={240} y={84} size={22} bold color={CAL.f}>Internos</T>
      {DENTRO.map(([t, n, y]) => (
        <g key={n}>
          <Icono t={t} x={190} y={y} s={0.9} />
          <T x={226} y={y + 7} size={20} bold anchor="start">{n}</T>
        </g>
      ))}
      {beat >= 1 && (
        <>
          <T x={240} y={34} size={22} bold color={CAL.p}>Externos</T>
          {FUERA.map(([t, n, x, y]) => (
            <g key={n}>
              <Icono t={t} x={x} y={y - 14} s={0.95} n={n} size={17} />
              <Flecha x1={x < 240 ? 98 : 382} y1={y - 14} x2={x < 240 ? 150 : 330} y2={y - 14 + (160 - y) * 0.25} color={CAL.p} doble width={1.8} />
            </g>
          ))}
        </>
      )}
    </Hoja>
  );
}

function RscFigure({ beat }: { beat: number }) {
  const escalon = (x: number, h: number, c: string, n: string, a: string, b: string) => (
    <g>
      <rect x={x} y={306 - h} width={146} height={h} fill={tinte(c)} stroke={c} strokeWidth={1.7} />
      <T x={x + 73} y={306 - h + 28} size={21} bold color={c}>{n}</T>
      <T x={x + 73} y={306 - h + 52} size={17}>{a}</T>
      <T x={x + 73} y={306 - h + 72} size={17}>{b}</T>
    </g>
  );
  return (
    <Hoja label="Responsabilidad social: se empieza por cumplir la ley y se va más allá">
      {escalon(20, 90, CAL.muted, "Ley", "impuestos,", "contratos")}
      {beat >= 1 && escalon(166, 160, CAL.f, "Personas", "igualdad, trato", "justo a proveedores")}
      {beat >= 1 && escalon(312, 230, CAL.ok, "Entorno", "menos residuos,", "ayuda al barrio")}
      <Icono t="fabrica" x={92} y={180} s={1.25} />
      {beat >= 1 && <T x={150} y={60} size={20} bold color={CAL.ok}>compromiso voluntario</T>}
      {beat >= 1 && <Flecha x1={64} y1={80} x2={296} y2={80} color={CAL.ok} width={2.6} />}
    </Hoja>
  );
}

/** Centro de cada grupo en el reto. */
const SITIOS: [number, number][] = [[62, 50], [240, 50], [418, 50], [62, 158], [418, 158], [140, 264], [340, 264]];

export default function B02Objetivos() {
  const [state, setState] = useNotebookState("emp2-02", INITIAL, validate);
  const result = state.checked ? checkR2(state.l) : null;
  return (
    <Leccion
      id="emp2-02"
      title="Objetivos y responsabilidad social"
      level={levelEmpresa(2)}
      dudas={B02_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "¿Qué busca una empresa?",
          eyebrow: "tres enfoques",
          figura: (beat) => <EnfoquesFigure beat={beat} />,
          textos: [
            <p key="a">Para la <strong>teoría clásica</strong>, el objetivo lo pone el empresario y es ganar lo máximo. Para comparar beneficios hay que mirar también el dinero invertido y el riesgo.</p>,
            <p key="b">Con el enfoque de los <strong>grupos de interés</strong>, la empresa reúne a personas con objetivos distintos: la plantilla quiere mejor sueldo, el cliente mejor precio, y el dueño más beneficio.</p>,
            <p key="c">Con el de <strong>creación de valor</strong>, se busca que crezca la riqueza conjunta de todos los que participan, no solo la de uno.</p>,
          ],
        },
        {
          titulo: "Los grupos de interés",
          eyebrow: "stakeholders, en inglés",
          figura: (beat) => <GruposFigure beat={beat} />,
          textos: [
            <p key="a">Un <strong>grupo de interés</strong> es cualquiera que influye en la empresa o a quien le afecta lo que hace. Los <strong>internos</strong> forman parte de ella: dueños, directivos y empleados.</p>,
            <div key="b">
              <p>Los <strong>externos</strong> están fuera: clientes, proveedores, bancos, competidores, Administración, vecinos y medio ambiente.</p>
              <Note tone="red">En el examen: «únicamente son relevantes los clientes y los proveedores» es falso. Con «únicamente», cualquier lista incompleta falla.</Note>
            </div>,
          ],
        },
        {
          titulo: "La responsabilidad social corporativa",
          eyebrow: "RSC",
          figura: (beat) => <RscFigure beat={beat} />,
          textos: [
            <p key="a">Una empresa causa efectos: da empleo, pero también ruido o residuos. Lo primero es cumplir la ley.</p>,
            <div key="b">
              <p>La <strong>RSC</strong> consiste en asumir además compromisos sociales y medioambientales con todos los grupos de interés, y no solo con los dueños.</p>
              <Note>Suele escribirse en un código de conducta. Una fábrica que insonoriza más de lo que exige la norma está haciendo RSC.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se hace: analizar a quién afecta una decisión",
        lead: "Una empresa toma una decisión, por ejemplo trabajar también de noche. Hay que decir a qué grupos afecta y qué quiere cada uno.",
        caption: "Los de dentro, los de fuera y en qué chocan sus intereses.",
        steps: [
          { tex: renglones("internos: dueños; directivos; empleados"), reason: "Repasamos los tres grupos de dentro y qué gana o pierde cada uno." },
          { tex: renglones("externos: clientes; proveedores; vecinos…"), reason: "Hacemos lo mismo con los de fuera, sin olvidar el medio ambiente ni la Administración." },
          { tex: renglones("conflicto: grupo A contra grupo B"), reason: "Buscamos dos grupos que quieran cosas opuestas." },
          { tex: renglones("ley: mínimo", "RSC: lo que se añade"), reason: "Separamos lo que obliga la ley de lo que la empresa hace por compromiso." },
        ],
      }}
      reto={{
        titulo: "Reto: el mapa de una fábrica",
        lead: "Una fábrica está rodeada por siete grupos de interés. Di cuáles son internos y cuáles externos.",
        caption: "Pulsa un grupo para cambiarlo: azul, interno; morado, externo.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: siete grupos de interés alrededor de una fábrica" interactive>
            <Icono t="fabrica" x={240} y={160} s={1.5} />
            {GRUPOS_2.map((g, k) => {
              const v = state.l[k]!;
              const c = v === NADA ? CAL.muted : result?.ok ? CAL.ok : v === "interno" ? CAL.f : CAL.p;
              const [x, y] = SITIOS[k]!;
              return (
                <g key={g.n} {...pulsable(`${g.n}: ${v}`, () => setState((s) => ({ l: s.l.map((u, i) => (i === k ? LADOS[(LADOS.indexOf(u as (typeof LADOS)[number]) + 1) % 3]! : u)), checked: false })))}>
                  <rect x={x - 54} y={y - 46} width={108} height={98} rx={10} fill={tinte(c)} stroke={c} strokeWidth={1.7} strokeDasharray={v === NADA ? "6 5" : undefined} />
                  <Icono t={g.t} x={x} y={y - 18} s={0.85} />
                  <T x={x} y={y + 23} size={g.n.length > 11 ? 16 : 18} bold>{g.n}</T>
                  <T x={x} y={y + 43} size={18} bold color={c}>{v === NADA ? "?" : v}</T>
                </g>
              );
            })}
          </Hoja>
        ),
      }}
    />
  );
}
