"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Hoja, Leccion, Organigrama, T, levelEmpresa, pulsable, tinte } from "./dibujo";
import { CASILLAS_4, FICHAS_4, INICIAL_4, checkR4, renglones } from "./tema3";
import { C04_DOUBTS } from "./tema3-dudas";
import { CasillaDafo, Lineas, casilla } from "./tema3-piezas";

/** Empresa; Tema 3; 4. DAFO y niveles de estrategia. */

type State = { c: number[]; sel: number; checked: boolean };
const INITIAL: State = { c: INICIAL_4, sel: -1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.c) && s.c.length === FICHAS_4.length && s.c.every((v) => [-1, 0, 1, 2, 3].includes(v)) && [0, 1, 2, 3].every((k) => s.c!.filter((v) => v === k).length <= 2);
  const sel = Number.isInteger(s.sel) && s.sel! >= 0 && s.sel! < FICHAS_4.length && ok && s.c![s.sel!] === -1 ? s.sel! : -1;
  return ok ? { c: s.c!, sel, checked: s.checked === true } : INITIAL;
};

const EJEMPLO = [
  ["pocos empleados", "página web lenta"],
  ["abre un gimnasio barato", "sube el alquiler"],
  ["buenos entrenadores", "socios contentos"],
  ["más interés por la salud", "cierra un rival"],
];

export function DafoFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Matriz DAFO de un gimnasio: lo interno a la izquierda y lo externo a la derecha">
      <T x={122} y={24} size={19} bold>dentro de la empresa</T>
      {beat >= 1 && <T x={358} y={24} size={19} bold>fuera, en el entorno</T>}
      {[0, 2, 1, 3].filter((k) => beat >= 1 || k % 2 === 0).map((k) => {
        const b = casilla(k, 132, 36);
        return (
          <g key={k}>
            <CasillaDafo k={k} h={132} y0={36} />
            <T x={b.x + b.w / 2} y={b.y + 42} size={16} color={CAL.muted}>{k < 2 ? "en contra" : "a favor"}</T>
            <Lineas x={b.x + b.w / 2} y={b.y + 80} l={EJEMPLO[k]!} size={20} />
          </g>
        );
      })}
    </Hoja>
  );
}

const PRIMARIAS = [
  ["Logística", "de entrada", "harina"],
  ["Producción", "", "hornear"],
  ["Logística", "de salida", "reparto"],
  ["Marketing", "y ventas", "cartel"],
  ["Servicio", "posventa", "quejas"],
];

function ValorFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="La cadena de valor: cinco actividades primarias, cuatro de apoyo y el margen">
      <T x={14} y={300} size={19} bold anchor="start" color={CAL.f}>actividades primarias</T>
      {PRIMARIAS.map(([a, b, ej], k) => (
        <g key={k}>
          <rect x={14 + k * 78} y={164} width={78} height={112} fill={CAL.fTint} stroke={CAL.f} strokeWidth={1.6} />
          <Lineas x={53 + k * 78} y={190} l={b ? [a!, b] : [a!]} size={15} bold color={CAL.f} />
          <T x={53 + k * 78} y={258} size={17} color={CAL.muted}>{ej}</T>
        </g>
      ))}
      {beat >= 1 && (
        <>
          <T x={14} y={26} size={19} bold anchor="start" color={CAL.g}>actividades de apoyo</T>
          {["Infraestructura: locales y dirección", "Recursos humanos", "Tecnología (I+D)", "Compras o abastecimiento"].map((t, k) => (
            <g key={t}>
              <rect x={14} y={36 + k * 32} width={390} height={32} fill={CAL.gTint} stroke={CAL.g} strokeWidth={1.6} />
              <T x={209} y={58 + k * 32} size={18} bold color={CAL.g}>{t}</T>
            </g>
          ))}
        </>
      )}
      {beat >= 2 && (
        <>
          <path d="M 404 36 L 474 156 L 404 276 Z" fill={CAL.okTint} stroke={CAL.ok} strokeWidth={1.8} strokeLinejoin="round" />
          <T x={434} y={162} size={17} bold color={CAL.ok}>margen</T>
        </>
      )}
    </Hoja>
  );
}

const NIVELES = [
  { n: "Corporativa", l: ["¿en qué negocios", "estamos?"], y: 8, c: CAL.p },
  { n: "Competitiva", l: ["¿cómo ganamos", "a los rivales?"], y: 114, c: CAL.f },
  { n: "Funcional", l: ["¿qué hace cada", "departamento?"], y: 220, c: CAL.ok },
];

function NivelesFigure({ beat }: { beat: number }) {
  const puestos = [
    { id: "d", n: "Dirección general", x: 307, y: 38, w: 150, color: CAL.p },
    { id: "a", n: "Panaderías", x: 230, y: 144, w: 112, padre: "d", color: CAL.f },
    { id: "b", n: "Cafeterías", x: 387, y: 144, w: 112, padre: "d", color: CAL.f },
    { id: "m", n: "Marketing", x: 187, y: 250, w: 77, padre: "a", color: CAL.ok },
    { id: "p", n: "Producción", x: 267, y: 250, w: 77, padre: "a", color: CAL.ok },
    { id: "f", n: "Finanzas", x: 347, y: 250, w: 77, padre: "b", color: CAL.ok },
    { id: "r", n: "Personal", x: 427, y: 250, w: 77, padre: "b", color: CAL.ok },
  ];
  return (
    <Hoja label="Los tres niveles de estrategia en el organigrama de una empresa">
      {NIVELES.slice(0, beat + 1).map((v) => (
        <g key={v.n}>
          <rect x={4} y={v.y} width={472} height={94} rx={10} fill={tinte(v.c)} fillOpacity={0.55} stroke={v.c} strokeWidth={1.2} strokeDasharray="6 5" />
          <T x={14} y={v.y + 28} size={20} bold anchor="start" color={v.c}>{v.n}</T>
          <Lineas x={14} y={v.y + 52} l={v.l} size={17} anchor="start" />
        </g>
      ))}
      <Organigrama puestos={puestos.slice(0, [1, 3, 7][beat] ?? 7)} size={15} />
    </Hoja>
  );
}

const H = 86;

export default function C04Dafo() {
  const [state, setState] = useNotebookState("emp3-04", INITIAL, validate);
  const result = state.checked ? checkR4(state.c) : null;
  const libres = FICHAS_4.map((_, k) => k).filter((k) => state.c[k] === -1);
  const ficha = (k: number) => {
    const donde = state.c[k]!;
    const enTablero = donde >= 0;
    const b = enTablero ? casilla(donde, H, 4) : null;
    const hueco = enTablero ? state.c.slice(0, k).filter((v) => v === donde).length : k;
    const x = b ? b.x + 6 : k % 2 === 0 ? 8 : 244;
    const y = b ? b.y + 25 + hueco * 30 : 194 + Math.floor(k / 2) * 31;
    const sel = state.sel === k;
    const c = result?.ok ? CAL.ok : enTablero ? CAL.axis : CAL.p;
    return (
      <g
        key={k}
        {...pulsable(`Ficha ${FICHAS_4[k]!.t}: ${enTablero ? CASILLAS_4[donde] : sel ? "elegida" : "sin colocar"}`, () =>
          setState((s) => (s.c[k]! >= 0 ? { c: s.c.map((v, i) => (i === k ? -1 : v)), sel: k, checked: false } : { ...s, sel: s.sel === k ? -1 : k, checked: false })),
        )}
      >
        <rect x={x} y={y} width={b ? 216 : 228} height={27} rx={7} fill={sel ? CAL.p : "#fff"} stroke={c} strokeWidth={sel ? 2.2 : 1.4} />
        <T x={x + (b ? 108 : 114)} y={y + 19} size={17} bold color={sel ? "#fff" : c}>{FICHAS_4[k]!.t}</T>
      </g>
    );
  };
  return (
    <Leccion
      id="emp3-04"
      title="DAFO y niveles de estrategia"
      level={levelEmpresa(3)}
      dudas={C04_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "El análisis DAFO",
          eyebrow: "dentro y fuera; a favor y en contra",
          figura: (beat) => <DafoFigure beat={beat} />,
          textos: [
            <p key="a">El <strong>DAFO</strong> resume la situación de una empresa. <strong>Debilidades</strong> y <strong>fortalezas</strong> son internas: dependen de ella y puede cambiarlas.</p>,
            <div key="b">
              <p><strong>Amenazas</strong> y <strong>oportunidades</strong> vienen del entorno. No se eligen: de unas hay que protegerse y las otras se aprovechan.</p>
              <Note>Una debilidad se corrige; una amenaza, no. Con el diagnóstico hecho se fijan los objetivos y la estrategia.</Note>
            </div>,
          ],
        },
        {
          titulo: "La cadena de valor",
          eyebrow: "mirar por dentro para hallar fortalezas",
          figura: (beat) => <ValorFigure beat={beat} />,
          textos: [
            <p key="a">La <strong>cadena de valor</strong> divide la empresa en actividades para ver cuáles hace bien. Las <strong>primarias</strong> llevan el producto hasta el cliente; en una panadería, de la harina a atender una queja.</p>,
            <p key="b">Las de <strong>apoyo</strong> sirven a todas las demás: locales, personal, tecnología y compras.</p>,
            <p key="c">El <strong>margen</strong> es la diferencia entre lo que paga el cliente y lo que cuestan todas las actividades juntas.</p>,
          ],
        },
        {
          titulo: "Tres niveles de estrategia",
          eyebrow: "quién decide qué",
          figura: (beat) => <NivelesFigure beat={beat} />,
          textos: [
            <p key="a">La <strong>estrategia</strong> es el conjunto de acciones para alcanzar los objetivos. La <strong>corporativa</strong> decide en qué negocios estar y cómo crecer.</p>,
            <p key="b">La <strong>competitiva</strong> es de cada negocio: cómo ganar a sus rivales. Las panaderías pueden ir a precio y las cafeterías, a calidad.</p>,
            <p key="c">La <strong>funcional</strong> es de cada departamento: qué hacen marketing, producción, finanzas o personal para que lo anterior funcione.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se hace: rellenar un DAFO",
        lead: "Tienes una lista de hechos sobre una empresa. Cada uno va a una sola casilla, y se decide con dos preguntas.",
        caption: "Dos respuestas de sí o no dan cuatro casillas.",
        steps: [
          { tex: renglones("¿depende de la empresa?"), reason: "Decidimos la columna: si puede cambiarlo ella, es interno; si no, externo." },
          { tex: renglones("¿le ayuda o le perjudica?"), reason: "Decidimos la fila: a favor o en contra." },
          { tex: renglones("interno: fortaleza o debilidad"), reason: "Juntamos las dos respuestas para lo que viene de dentro." },
          { tex: renglones("externo: oportunidad o amenaza"), reason: "Hacemos lo mismo con lo que viene de fuera." },
        ],
      }}
      reto={{
        titulo: "Reto: el DAFO de una panadería",
        lead: "Coloca los ocho hechos en la matriz. Van dos en cada casilla.",
        caption: "Pulsa una ficha y luego su casilla. Pulsa una ficha colocada para sacarla.",
        result,
        onCheck: () => setState((s) => ({ ...s, sel: -1, checked: true })),
        figura: (
          <Hoja label="Reto: matriz DAFO vacía y ocho fichas" interactive>
            {CASILLAS_4.map((_, k) => {
              const cuantas = state.c.filter((v) => v === k).length;
              return <CasillaDafo key={k} k={k} h={H} y0={4} cuantas={cuantas} onPress={() => setState((s) => (s.sel < 0 || s.c.filter((v) => v === k).length >= 2 ? s : { c: s.c.map((v, i) => (i === s.sel ? k : v)), sel: -1, checked: false }))} />;
            })}
            {FICHAS_4.map((_, k) => ficha(k))}
            {libres.length === 0 && !result?.ok && <T x={240} y={256} size={19} color={CAL.muted}>todas colocadas</T>}
          </Hoja>
        ),
      }}
    />
  );
}
