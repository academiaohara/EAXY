"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Flecha, Hoja, Icono, Leccion, Marco, Pulsador, T, levelEmpresa, tinte, type TipoIcono } from "./dibujo";
import { EMPRESAS_7, FILAS_7, NADA, checkR7, renglones, siguiente } from "./tema3";
import { C07_DOUBTS } from "./tema3-dudas";
import { Lineas } from "./tema3-piezas";

/** Empresa; Tema 3; 7. Liderar en costes o diferenciarse. */

type State = { f: string[][]; checked: boolean };
const INITIAL: State = { f: EMPRESAS_7.map(() => FILAS_7.map(() => NADA)), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.f) && s.f.length === 2 && s.f.every((c) => Array.isArray(c) && c.length === FILAS_7.length && c.every((v, k) => (FILAS_7[k]!.v as readonly string[]).includes(v)));
  return ok ? { f: s.f!, checked: s.checked === true } : INITIAL;
};

/** Precio y coste de una mochila en tres empresas. */
const MOCHILAS = [
  { n: "competencia", p: 50, c: 40, color: CAL.axis },
  { n: "líder en costes", p: 44, c: 26, color: CAL.f },
  { n: "diferenciada", p: 76, c: 54, color: CAL.p },
];

function BarrasFigure({ beat }: { beat: number }) {
  const S = 2.9;
  const base = 278;
  return (
    <Hoja label="Precio, coste y margen de una mochila en tres empresas">
      <path d={`M 14 ${base} H 466`} stroke={CAL.axis} strokeWidth={1.8} />
      {MOCHILAS.slice(0, beat + 1).map((m, k) => {
        const x = 34 + k * 152;
        return (
          <g key={m.n}>
            <rect x={x} y={base - m.c * S} width={108} height={m.c * S} fill="#e2e8f0" stroke="#334155" strokeWidth={1.5} />
            <T x={x + 54} y={base - 12} size={19}>{`coste ${m.c} €`}</T>
            <rect x={x} y={base - m.p * S} width={108} height={(m.p - m.c) * S} fill={CAL.okTint} stroke={CAL.ok} strokeWidth={1.8} />
            <T x={x + 54} y={base - ((m.p + m.c) / 2) * S + 7} size={19} bold color={CAL.ok}>{`gana ${m.p - m.c} €`}</T>
            <T x={x + 54} y={base - m.p * S - 9} size={20} bold color={m.color}>{`precio ${m.p} €`}</T>
            <T x={x + 54} y={base + 24} size={19} bold color={m.color}>{m.n}</T>
          </g>
        );
      })}
    </Hoja>
  );
}

const COMO: { n: string; color: string; t: TipoIcono; como: string[]; riesgo: string[] }[] = [
  { n: "Costes", color: CAL.f, t: "fabrica", como: ["producir a gran escala", "materia prima barata", "proceso eficiente"], riesgo: ["planta muy rígida si", "cambia la demanda"] },
  { n: "Diferenciación", color: CAL.p, t: "etiqueta", como: ["producto mejor o único", "marca y diseño", "buen servicio"], riesgo: ["que otras lo imiten", "y deje de ser único"] },
];

function ComoFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Cómo se consigue cada estrategia y qué riesgo tiene">
      {COMO.map((c, k) => (
        <g key={c.n}>
          <Marco x={10 + k * 236} y={8} w={224} h={188} n={c.n} color={c.color} size={21}>
            <Icono t={c.t} x={122 + k * 236} y={66} s={1.05} />
            <Lineas x={122 + k * 236} y={122} l={c.como} size={20} />
          </Marco>
          {beat >= 1 && (
            <g>
              <rect x={10 + k * 236} y={210} width={224} height={98} rx={10} fill={CAL.badTint} stroke={CAL.bad} strokeWidth={1.7} />
              <T x={122 + k * 236} y={236} size={19} bold color={CAL.bad}>riesgo</T>
              <Lineas x={122 + k * 236} y={264} l={c.riesgo} size={20} />
            </g>
          )}
        </g>
      ))}
    </Hoja>
  );
}

function InnovacionFigure({ beat }: { beat: number }) {
  const fila = (y: number, t: TipoIcono, a: string, l: string[], b: string, sub: string, color: string) => (
    <g>
      <rect x={10} y={y} width={214} height={130} rx={10} fill={CAL.gTint} stroke={CAL.g} strokeWidth={1.7} />
      <Icono t={t} x={117} y={y + 32} s={0.95} />
      <T x={117} y={y + 78} size={20} bold color={CAL.g}>{a}</T>
      <Lineas x={117} y={y + 100} l={l} size={17} />
      <Flecha x1={232} y1={y + 65} x2={280} y2={y + 65} color={color} width={3.4} />
      <rect x={290} y={y + 24} width={180} height={82} rx={10} fill={tinte(color)} stroke={color} strokeWidth={1.8} />
      <T x={380} y={y + 58} size={21} bold color={color}>{b}</T>
      <T x={380} y={y + 84} size={18}>{sub}</T>
    </g>
  );
  return (
    <Hoja label="La innovación de proceso lleva al liderazgo en costes; la de producto, a la diferenciación">
      {fila(14, "maquina", "Innovación de proceso", ["un robot que pinta", "gastando menos pintura"], "Costes", "igual, más barato", CAL.f)}
      {beat >= 1 && fila(170, "bombilla", "Innovación de producto", ["una mochila que carga", "el móvil"], "Diferenciación", "distinto, mejor", CAL.p)}
    </Hoja>
  );
}

export default function C07Competitiva() {
  const [state, setState] = useNotebookState("emp3-07", INITIAL, validate);
  const result = state.checked ? checkR7(state.f) : null;
  return (
    <Leccion
      id="emp3-07"
      title="Liderar en costes o diferenciarse"
      level={levelEmpresa(3)}
      dudas={C07_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Dos formas de ganar más",
          eyebrow: "bajar el coste o subir el valor",
          figura: (beat) => <BarrasFigure beat={beat} />,
          textos: [
            <p key="a">El margen es lo que queda entre el precio y el coste. Aquí, la competencia vende una mochila a 50 € y gana 10 €.</p>,
            <p key="b">La <strong>líder en costes</strong> hace una mochila parecida mucho más barata. Puede bajar el precio y aun así ganar más.</p>,
            <p key="c">La <strong>diferenciada</strong> ofrece algo que el cliente ve mejor, y por eso acepta pagar más. Le cuesta más hacerla, pero el precio sube más que el coste.</p>,
          ],
        },
        {
          titulo: "Cómo se consigue y qué se arriesga",
          eyebrow: "vías y riesgos",
          figura: (beat) => <ComoFigure beat={beat} />,
          textos: [
            <p key="a">El coste baja con mucha escala, materia prima barata o un proceso mejor. La diferencia nace del producto, la marca, el diseño o el servicio.</p>,
            <div key="b">
              <p>Cada una tiene su riesgo. Una planta hecha para un solo producto no se adapta si cambian los gustos o la técnica. Y lo que hoy es único, mañana lo copian.</p>
              <Note tone="red">Vender barato no es liderar en costes. Si se baja el precio sin bajar el coste, solo se pierde margen.</Note>
            </div>,
          ],
        },
        {
          titulo: "La innovación que pide cada una",
          eyebrow: "pregunta de examen",
          figura: (beat) => <InnovacionFigure beat={beat} />,
          textos: [
            <p key="a">La <strong>innovación de proceso</strong> cambia cómo se fabrica: sale lo mismo con menos coste. Es la que encaja con el liderazgo en <strong>costes</strong>.</p>,
            <p key="b">La <strong>innovación de producto</strong> cambia lo que se vende: algo nuevo o mejor. Es la que encaja con la <strong>diferenciación</strong>.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se hace: reconocer la estrategia",
        lead: "Te describen un negocio. Hay que decir cómo compite y dónde debería gastar en I+D.",
        caption: "En general, proceso con costes y producto con diferenciación.",
        steps: [
          { tex: renglones("¿por qué la eligen los clientes?"), reason: "Buscamos el motivo de la compra: porque es más barata o porque es distinta." },
          { tex: renglones("por el precio: ¿tiene menos coste?"), reason: "Si es por el precio, comprobamos que su coste también es menor. Si no, es solo una rebaja." },
          { tex: renglones("por ser distinta: ¿pagan más?"), reason: "Si es por el producto, comprobamos que el cliente acepta un precio mayor." },
          { tex: renglones("costes: innovación de proceso", "diferenciación: innovación de producto"), reason: "Elegimos la innovación que refuerza esa ventaja." },
        ],
      }}
      reto={{
        titulo: "Reto: la ficha de dos empresas",
        lead: "Una fabrica millones de tornillos corrientes. La otra hace bicicletas a la medida de cada ciclista. Completa la ficha de cada una frente a su competencia.",
        caption: "Pulsa cada hueco para cambiar su valor.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: ficha con la estrategia, el precio, la innovación y el riesgo de dos empresas" interactive>
            <Icono t="fabrica" x={209} y={36} s={1.15} n={EMPRESAS_7[0]} size={20} />
            <Icono t="persona" x={385} y={36} s={1.15} n={EMPRESAS_7[1]} size={20} />
            {FILAS_7.map((r, k) => {
              const y = 98 + k * 55;
              return (
                <g key={r.n}>
                  <path d={`M 10 ${y - 5} H 470`} stroke="#cbd5e1" strokeWidth={1.3} />
                  <T x={12} y={y + 28} size={19} bold anchor="start">{r.n}</T>
                  {EMPRESAS_7.map((e, i) => (
                    <Pulsador key={e} x={124 + i * 176} y={y + 2} w={170} h={41} size={20} texto={state.f[i]![k]!} label={`${r.n} de ${e}`} ok={result?.ok} onPress={() => setState((s) => ({ f: s.f.map((c, a) => (a === i ? c.map((v, b) => (b === k ? siguiente(r.v as readonly string[], v) : v)) : c)), checked: false }))} />
                  ))}
                </g>
              );
            })}
          </Hoja>
        ),
      }}
    />
  );
}
