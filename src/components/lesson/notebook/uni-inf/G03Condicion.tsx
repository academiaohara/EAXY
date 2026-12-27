"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { MONO, Py, T } from "./dibujo";
import { Pulsador, tinte } from "./hardware";
import { Barra, Excel, Formula, vista, type Celda } from "./hoja";
import { INICIAL_3, LEVEL_7, OPCIONES_3, checkR3, hoja3, renglones, siguiente } from "./tema7";
import { G03_DOUBTS } from "./tema7-dudas";

/** Fundamentos de Informática · Tema 7 · 3. SI y formato condicional. */

type State = { h: string[]; checked: boolean };
const INITIAL: State = { h: [...INICIAL_3], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.h) && s.h.length === INICIAL_3.length && s.h.every((v, k) => (OPCIONES_3[k] as readonly string[]).includes(v)) ? { h: s.h, checked: s.checked === true } : INITIAL;
};

const ANCHOS = [112, 92, 92, 92];
const ROJO: Partial<Celda> = { fill: "#fcd5cf", color: "#b42318", bold: true };
const BUENA = ["B2", ">=", "2*C2", "SÍ", "NO", "SÍ"];

const PARTES = [
  { t: "condición", d: "¿se cumple?", c: CAL.f },
  { t: "si se cumple", d: "escribe SÍ", c: CAL.ok },
  { t: "si no", d: "escribe NO", c: CAL.bad },
];

function SiFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="SI pregunta una condición y escribe un valor u otro">
      <path d="M 240 14 L 372 62 L 240 110 L 108 62 Z" fill={tinte(CAL.f)} stroke={CAL.f} strokeWidth={1.8} strokeLinejoin="round" />
      <T x={240} y={58} size={20} bold color={CAL.f}>¿hombres al menos</T>
      <T x={240} y={82} size={20} bold color={CAL.f}>el doble?</T>
      {[{ x: 60, t: "SÍ", c: CAL.ok, x0: 108 }, { x: 420, t: "NO", c: CAL.bad, x0: 372 }].map((r) => (
        <g key={r.t}>
          <path d={`M ${r.x0} 62 H ${r.x} V 130 m -6 -9 l 6 9 l 6 -9`} fill="none" stroke={r.c} strokeWidth={2.2} strokeLinejoin="round" />
          <rect x={r.x - 40} y={134} width={80} height={44} rx={8} fill={tinte(r.c)} stroke={r.c} strokeWidth={1.8} />
          <T x={r.x} y={164} size={25} bold color={r.c}>{r.t}</T>
        </g>
      ))}
      {beat >= 1 && (
        <>
          <Formula x={86} y={222} size={20} trozos={["=SI(", { t: "B2>=2*C2", color: CAL.f }, ";", { t: '"SÍ"', color: CAL.ok }, ";", { t: '"NO"', color: CAL.bad }, ")"]} />
          {PARTES.map((p, k) => (
            <g key={p.t}>
              <rect x={14 + k * 154} y={246} width={144} height={58} rx={8} fill={tinte(p.c)} stroke={p.c} strokeWidth={1.4} />
              <T x={86 + k * 154} y={270} size={20} bold color={p.c}>{p.t}</T>
              <T x={86 + k * 154} y={293} size={18}>{p.d}</T>
            </g>
          ))}
        </>
      )}
    </Hoja>
  );
}

const FRASES = [
  { f: "al menos el doble", c: "B2>=2*C2", v: true },
  { f: "más del doble", c: "B2>2*C2", v: false },
  { f: "como mucho el doble", c: "B2<=2*C2", v: true },
  { f: "menos del doble", c: "B2<2*C2", v: false },
];

function FrasesFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Cuatro frases y su comparación, y qué dice cada una cuando hay justo el doble">
      <T x={26} y={32} size={20} bold anchor="start" color={CAL.muted}>el enunciado dice</T>
      <T x={222} y={32} size={20} bold anchor="start" color={CAL.muted}>se escribe</T>
      {beat >= 1 && <T x={416} y={32} size={20} bold color={CAL.p}>60 y 30</T>}
      {FRASES.map((r, k) => {
        const y = 44 + k * 66;
        const c = r.v ? CAL.ok : CAL.bad;
        return (
          <g key={r.f}>
            <rect x={14} y={y} width={342} height={54} rx={8} fill={CAL.card} stroke="#cbd5e1" strokeWidth={1.4} />
            <T x={26} y={y + 34} size={21} anchor="start">{r.f}</T>
            <text x={222} y={y + 33} fontSize={18} fontWeight={700} fill={CAL.f} style={{ fontFamily: MONO, whiteSpace: "pre" }}>{r.c}</text>
            {beat >= 1 && (
              <>
                <rect x={370} y={y} width={92} height={54} rx={8} fill={tinte(c)} stroke={c} strokeWidth={1.4} />
                <T x={416} y={y + 34} size={21} bold color={c}>{r.v ? "SÍ" : "NO"}</T>
              </>
            )}
          </g>
        );
      })}
    </Hoja>
  );
}

function ReglaFigure({ beat }: { beat: number }) {
  const hoja = beat === 2 ? { ...hoja3(BUENA), B4: "70" } : hoja3(BUENA);
  return (
    <Hoja label="La regla pone en rojo las celdas de la columna D que contienen SÍ">
      <Excel
        x={33}
        y={12}
        anchos={ANCHOS}
        filas={5}
        rh={32}
        size={20}
        celda={vista(hoja, { tono: (r, t) => (r[0] === "D" && r !== "D1" ? { al: "middle", ...(beat >= 1 && t === "SÍ" ? ROJO : {}) } : beat === 2 && r === "B4" ? { fill: CAL.gTint, color: CAL.g, bold: true } : undefined) })}
        marcas={[{ r: "D2:D5", color: CAL.p, dashed: true }]}
      />
      {beat === 0 ? (
        <>
          <T x={240} y={234} size={22} bold color={CAL.p}>1) se selecciona D2:D5, sin el título</T>
          <T x={240} y={264} size={20} color={CAL.muted}>solo las celdas con SÍ o NO</T>
        </>
      ) : beat === 1 ? (
        <>
          <T x={240} y={224} size={20} color={CAL.muted}>pestaña Inicio; botón Formato condicional</T>
          <T x={240} y={250} size={20} color={CAL.muted}>Reglas para resaltar celdas; Es igual a…</T>
          <rect x={78} y={264} width={324} height={42} rx={8} fill="#fff" stroke={CAL.p} strokeWidth={1.6} />
          <T x={240} y={292} size={21} bold color={CAL.p}>si es igual a SÍ: relleno rojo</T>
        </>
      ) : (
        <>
          <T x={240} y={236} size={22} bold color={CAL.g}>B4 pasa de 90 a 70</T>
          <T x={240} y={268} size={20} color={CAL.muted}>70 no llega al doble de 40: NO, y sin color</T>
        </>
      )}
    </Hoja>
  );
}

export default function G03Condicion() {
  const [state, setState] = useNotebookState("inf7-03", INITIAL, validate);
  const result = state.checked ? checkR3(state.h) : null;
  const pulsa = (k: number) => () => setState((s) => ({ h: s.h.map((v, i) => (i === k ? siguiente(OPCIONES_3[k] as readonly string[], v) : v)), checked: false }));
  const ficha = (k: number, label: string, comillas = false) => ({ t: comillas ? `"${state.h[k]}"` : state.h[k]!, label, onPress: pulsa(k) });
  return (
    <Leccion
      id="inf7-03"
      title="SI y formato condicional"
      level={LEVEL_7}
      dudas={G03_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "SI elige entre dos valores",
          eyebrow: "una pregunta con dos salidas",
          figura: (beat) => <SiFigure beat={beat} />,
          textos: [
            <p key="a"><Py>SI</Py> hace lo mismo que <Py>if … else</Py> en Python: mira una condición y da un valor u otro.</p>,
            <p key="b">Lleva tres partes separadas por punto y coma. Los textos van entre <strong>comillas</strong>; los números y las celdas, no.</p>,
          ],
        },
        {
          titulo: "De la frase a la comparación",
          eyebrow: "el caso igual decide",
          figura: (beat) => <FrasesFigure beat={beat} />,
          textos: [
            <p key="a">«B es al menos el doble de C» se traduce como <Py>{"B2>=2*C2"}</Py>. El 2 multiplica al <strong>pequeño</strong>.</p>,
            <p key="b">Prueba siempre con el caso igual. Con 60 hombres y 30 mujeres hay justo el doble: «al menos» lo acepta y «más del» no.</p>,
          ],
        },
        {
          titulo: "Colorear según el valor",
          eyebrow: "formato condicional",
          figura: (beat) => <ReglaFigure beat={beat} />,
          textos: [
            <p key="a">El <strong>formato condicional</strong> cambia el aspecto de una celda según lo que contiene. Primero se seleccionan las celdas.</p>,
            <p key="b">Después se crea la regla: qué tiene que cumplir la celda y qué aspecto toma.</p>,
            <div key="c">
              <p>La regla sigue activa: si cambia un dato, el color cambia solo.</p>
              <Note>Pintar las celdas a mano no vale: el color se quedaría aunque el SÍ pasara a NO.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: una columna con SÍ o NO",
        lead: "«Escribe SÍ o NO según si…», y después «una regla que coloree de rojo las celdas con SÍ».",
        caption: "La frase da el símbolo. Al menos: >=; más de: >; como mucho: <=; menos de: <.",
        steps: [
          { tex: renglones("dato1>=2*dato2"), reason: "Se traduce la condición con las celdas de la primera fila." },
          { tex: renglones('=SI(condición;"SÍ";"NO")'), reason: "Se mete en la función, con los textos entre comillas." },
          { tex: renglones("copiar hacia abajo"), reason: "Las referencias son relativas: cada fila usa sus datos." },
          { tex: renglones("regla: igual a SÍ; rojo"), reason: "Se seleccionan las celdas calculadas y se crea la regla." },
        ],
      }}
      reto={{
        titulo: "Reto: marca los grados en rojo",
        lead: "En la columna D tiene que poner SÍ cuando los hombres sean al menos el doble que las mujeres, y NO en el resto. Los SÍ, en rojo.",
        caption: "Pulsa cada ficha de la fórmula y la de la regla. La hoja se calcula sola.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: completar la función SI y la regla de color" interactive>
            <Barra x={14} y={12} w={452} celda="D2" size={17} ok={result?.ok} trozos={["=SI(", ficha(0, "Primer lado"), ficha(1, "Comparación"), ficha(2, "Segundo lado"), ";", ficha(3, "Si se cumple", true), ";", ficha(4, "Si no se cumple", true), ")"]} />
            <Excel x={33} y={62} anchos={ANCHOS} filas={5} rh={34} size={20} celda={vista(hoja3(state.h), { tono: (r, t) => (r[0] === "D" && r !== "D1" ? { al: "middle", ...(t === state.h[5] ? ROJO : {}) } : undefined) })} activa="D2" />
            <T x={262} y={296} size={21} anchor="end">La regla pone en rojo los</T>
            <Pulsador x={272} y={270} w={76} h={40} size={22} texto={state.h[5]!} label="Texto que se pone en rojo" ok={result?.ok} onPress={pulsa(5)} />
          </Hoja>
        ),
      }}
    />
  );
}
