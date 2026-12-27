"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Bus, CAL, Flecha, Hoja, Icono, Leccion, Marco, T, levelEmpresa, pulsable, tinte } from "./dibujo";
import { INICIAL_5, TIROS_5, casilla, checkR5, type R5 } from "./tema7";
import { G05_DOUBTS } from "./tema7-dudas";
import { Diana, Impactos } from "./tema7-piezas";

/** Empresa; Tema 7; 5. Análisis del puesto y perfil, reclutamiento interno y externo, y fiabilidad frente a validez. */

type State = { d: R5; checked: boolean };
const INITIAL: State = { d: INICIAL_5, checked: false };
const esDiana = (v: unknown): v is number[] => Array.isArray(v) && v.length <= TIROS_5 && new Set(v).size === v.length && v.every((k) => Number.isInteger(k) && k >= 0 && k < 25);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.d) && s.d.length === 2 && s.d.every(esDiana) ? { d: s.d, checked: s.checked === true } : INITIAL;
};

function PerfilFigure({ beat }: { beat: number }) {
  const lista = (x: number, l: readonly string[]) => l.map((t, k) => <T key={t} x={x} y={106 + k * 34} size={19} anchor="start">{t}</T>);
  return (
    <Hoja label="De las tareas del puesto sale el perfil de la persona">
      <T x={240} y={26} size={20} bold color={CAL.muted}>puesto: técnica de mantenimiento</T>
      <Marco x={10} y={44} w={198} h={184} n="Tareas" color={CAL.f} size={21} />
      {lista(24, ["reparar las máquinas", "llamar a Alemania", "hacer guardias", "apuntar cada avería"])}
      {beat >= 1 && (
        <>
          <Bus x1={214} y1={128} x2={266} y2={128} g={16} color={CAL.ok} />
          <Marco x={272} y={44} w={198} h={184} n="Perfil" color={CAL.ok} size={21} />
          {lista(286, ["formación técnica", "inglés para negociar", "disponible de noche", "persona ordenada"])}
        </>
      )}
      {beat >= 2 && (
        <>
          <Flecha x1={370} y1={238} x2={110} y2={238} codo={266} color={CAL.bad} dashed width={2.4} />
          <path d="M 228 254 l 24 24 m 0 -24 l -24 24" stroke={CAL.bad} strokeWidth={4} strokeLinecap="round" />
          <T x={240} y={306} size={20} bold color={CAL.bad}>al revés no: el puesto no se hace a medida de alguien</T>
        </>
      )}
    </Hoja>
  );
}

function ReclutarFigure({ beat }: { beat: number }) {
  const lista = (x: number, l: readonly string[]) => l.map((t, k) => <T key={t} x={x} y={156 + k * 26} size={18}>{t}</T>);
  return (
    <Hoja label="Reclutamiento interno y externo: dónde se busca, ventaja e inconveniente">
      <Marco x={10} y={12} w={224} h={222} n="Interno" color={CAL.f} size={21} />
      <Icono t="persona" x={76} y={92} s={1} />
      <Flecha x1={102} y1={104} x2={142} y2={78} color={CAL.f} width={2.6} />
      <Icono t="directivo" x={170} y={82} s={1.1} />
      {lista(122, ["tablón de anuncios", "boletín de la empresa", "reuniones"])}
      <T x={122} y={262} size={19} bold color={CAL.ok}>motiva; ya se conocen</T>
      <T x={122} y={288} size={19} bold color={CAL.bad}>pocas ideas nuevas</T>
      {beat >= 1 && (
        <>
          <Marco x={246} y={12} w={224} h={222} n="Externo" color={CAL.g} size={21} />
          <Icono t="globo" x={306} y={88} s={1.05} />
          <Flecha x1={336} y1={88} x2={382} y2={88} color={CAL.g} width={2.6} />
          <Icono t="oficina" x={412} y={86} s={1.1} />
          {lista(358, ["webs de empleo; agencias", "centros de estudios", "recomendaciones"])}
          <T x={358} y={262} size={19} bold color={CAL.ok}>trae aire fresco</T>
          <T x={358} y={288} size={19} bold color={CAL.bad}>más caro y más lento</T>
        </>
      )}
    </Hoja>
  );
}

const PRUEBAS = [
  { n: "solo fiable", s: ["siempre igual,", "pero lejos"], t: [3, 4, 8, 9], c: CAL.bad },
  { n: "ni una ni otra", s: ["cada vez,", "otro resultado"], t: [1, 9, 15, 23], c: CAL.bad },
  { n: "fiable y válida", s: ["siempre igual", "y en el centro"], t: [7, 11, 12, 13], c: CAL.ok },
] as const;

export function DianasFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Tres pruebas de selección como tres dianas">
      {PRUEBAS.slice(0, beat + 1).map((p, k) => {
        const x = 82 + k * 158;
        return (
          <g key={p.n}>
            <Diana x={x} y={110} r={70} />
            <Impactos x={x} y={110} paso={20} tiros={p.t} />
            <T x={x} y={216} size={20} bold color={p.c}>{p.n}</T>
            {p.s.map((l, i) => <T key={l} x={x} y={244 + i * 22} size={18} color={CAL.muted}>{l}</T>)}
          </g>
        );
      })}
    </Hoja>
  );
}

const TITULOS = ["1. Fiable, pero no válida", "2. Fiable y válida"] as const;

export default function G05Seleccion() {
  const [state, setState] = useNotebookState("emp7-05", INITIAL, validate);
  const result = state.checked ? checkR5(state.d) : null;
  const pulsa = (d: number, k: number) =>
    setState((s) => {
      const t = s.d[d]!;
      const v = t.includes(k) ? t.filter((u) => u !== k) : t.length < TIROS_5 ? [...t, k] : t;
      return { d: s.d.map((u, i) => (i === d ? v : u)) as R5, checked: false };
    });
  return (
    <Leccion
      id="emp7-05"
      title="Planificar, reclutar y seleccionar"
      level={levelEmpresa(7)}
      dudas={G05_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Primero las tareas, después el perfil",
          eyebrow: "el análisis del puesto",
          figura: (beat) => <PerfilFigure beat={beat} />,
          textos: [
            <p key="a">Antes de contratar se <strong>planifica</strong>: cuántas personas harán falta y de qué tipo. Después se <strong>analiza el puesto</strong>. Su <strong>descripción</strong> dice qué se hace en él.</p>,
            <p key="b">De ahí sale el <strong>perfil</strong>, o especificación: qué conocimientos, habilidades y actitudes hacen falta para hacer esas tareas.</p>,
            <Note key="c" tone="red">Cae en el examen: el perfil se construye a partir de la descripción de las tareas. Ni el puesto ni el organigrama se dibujan a partir de los perfiles de quienes ya trabajan allí.</Note>,
          ],
        },
        {
          titulo: "Buscar dentro o buscar fuera",
          eyebrow: "reclutar es atraer candidatos",
          figura: (beat) => <ReclutarFigure beat={beat} />,
          textos: [
            <p key="a"><strong>Reclutamiento interno</strong>: el candidato ya trabaja en la empresa. Se le conoce y ascender motiva, pero deja otra vacante detrás.</p>,
            <div key="b">
              <p><strong>Reclutamiento externo</strong>: se busca fuera. Llegan ideas y conocimientos nuevos, con más coste y más riesgo de equivocarse.</p>
              <Note>Si un empleado recomienda a una amiga, el reclutamiento es externo: ella todavía no trabaja allí.</Note>
            </div>,
          ],
        },
        {
          titulo: "¿Mide bien la prueba?",
          eyebrow: "seleccionar es predecir",
          figura: (beat) => <DianasFigure beat={beat} />,
          textos: [
            <p key="a"><strong>Seleccionar</strong> es predecir quién hará mejor el trabajo. Pesar a los candidatos da siempre el mismo número: es una medida <strong>fiable</strong>. Pero no dice nada de cómo programan: no es <strong>válida</strong>.</p>,
            <p key="b">Una charla sin guion depende del día y de quién pregunte. La misma persona sacaría un 8 o un 4: ni fiable ni válida.</p>,
            <p key="c">Una prueba práctica con las tareas del puesto y corregida con la misma plantilla puede cumplir las dos. Por eso se combinan currículum, referencias, pruebas y entrevistas con guion.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: cuántas personas contratar",
        lead: "Se compara el trabajo que habrá con las personas que seguirán en la empresa.",
        caption: "Las horas por persona son las que se trabajan de verdad en un año, sin vacaciones ni festivos.",
        steps: [
          { tex: String.raw`N = \dfrac{H}{h}`, reason: "Personas necesarias: las horas de trabajo previstas entre las que hace cada una. Se redondea hacia arriba." },
          { tex: String.raw`D = P - B`, reason: "Personas disponibles: la plantilla de hoy menos las bajas previstas, como jubilaciones o ascensos a otro puesto." },
          { tex: String.raw`C = N - D`, reason: "Lo que falta es lo que hay que contratar. Si sale negativo, sobra gente en ese puesto." },
          { tex: String.raw`\text{coste} = C \cdot (c_r + c_f)`, reason: "Cada incorporación cuesta el proceso de selección y la formación inicial." },
        ],
      }}
      reto={{
        titulo: "Reto: dos pruebas de selección",
        lead: "El centro de la diana es lo que pide el puesto. Cada impacto es una vez que la misma persona hace la prueba. Dibuja los 4 impactos de cada una.",
        caption: "Pulsa una casilla para poner un impacto, y otra vez para quitarlo.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: cuatro impactos en cada una de las dos dianas" interactive>
            {[120, 360].map((x, d) => (
              <g key={x}>
                <T x={x} y={26} size={20} bold color={result?.ok ? CAL.ok : CAL.f}>{TITULOS[d]}</T>
                <Diana x={x} y={156} r={114} />
                {Array.from({ length: 25 }, (_, k) => {
                  const c = casilla(k);
                  const on = state.d[d]!.includes(k);
                  return (
                    <g key={k} {...pulsable(`Diana ${d + 1}, fila ${c.y + 3}, columna ${c.x + 3}: ${on ? "con impacto" : "vacía"}`, () => pulsa(d, k))}>
                      <circle cx={x + c.x * 37} cy={156 + c.y * 37} r={17} fill="#fff" fillOpacity={0.01} />
                      <circle cx={x + c.x * 37} cy={156 + c.y * 37} r={on ? 12 : 4.5} fill={on ? CAL.p : tinte(CAL.p)} stroke={on ? "#fff" : "#94a3b8"} strokeWidth={1.4} />
                    </g>
                  );
                })}
                <T x={x} y={302} size={18} bold color={CAL.muted}>{`${state.d[d]!.length} de 4 impactos`}</T>
              </g>
            ))}
          </Hoja>
        ),
      }}
    />
  );
}
