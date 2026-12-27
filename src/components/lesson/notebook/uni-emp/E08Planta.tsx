"use client";

import { useState } from "react";
import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Flecha, Hoja, Icono, Leccion, Marco, levelEmpresa, pulsable, tinte } from "./dibujo";
import { Puesto, Ruta, T } from "./tema5-piezas";
import { INICIAL_8, MAQUINAS_8, checkR8, intercambia, renglones } from "./tema5";
import { E08_DOUBTS } from "./tema5-dudas";

/** Empresa; Tema 5; 8. Capacidad, localización y distribución en planta. */

type State = { orden: number[]; checked: boolean };
const INITIAL: State = { orden: [...INICIAL_8], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.orden) && s.orden.length === MAQUINAS_8.length && [...s.orden].sort().every((v, k) => v === k) ? { orden: s.orden, checked: s.checked === true } : INITIAL;
};

function CapacidadFigure({ beat }: { beat: number }) {
  const puestos = [
    { n: "cortar", v: 60, c: CAL.f },
    { n: "montar", v: 40, c: CAL.bad },
    { n: "pintar", v: 50, c: CAL.f },
  ];
  return (
    <Hoja label="La capacidad de la línea es la de su puesto más lento; la localización depende de qué cuesta más transportar">
      <T x={240} y={24} size={19} bold>Capacidad: la fija el puesto más lento</T>
      {puestos.map((p, k) => {
        const x = 74 + k * 128;
        const h = p.v * 0.95;
        return (
          <g key={p.n}>
            <rect x={x - 52} y={84 - h / 2} width={104} height={h} fill={tinte(p.c)} stroke={p.c} strokeWidth={1.8} />
            <T x={x} y={91} size={20} bold color={p.c}>{`${p.v} u/h`}</T>
            <T x={x} y={138} size={17}>{p.n}</T>
            <Flecha x1={x + 54} y1={84} x2={x + 74} y2={84} width={3} />
          </g>
        );
      })}
      <T x={436} y={82} size={22} bold color={CAL.bad}>40</T>
      <T x={436} y={102} size={16}>u/h</T>
      {beat >= 1 && (
        <>
          <path d="M 14 154 H 466" stroke={CAL.cardBorder} strokeWidth={1.5} />
          <T x={240} y={178} size={19} bold>Localización: ¿qué cuesta más mover?</T>
          <Icono t="campo" x={52} y={214} s={0.95} n="origen" size={16} />
          <Icono t="fabrica" x={124} y={214} s={0.85} />
          <Flecha x1={156} y1={222} x2={206} y2={222} width={1.8} />
          <T x={124} y={274} size={16}>la materia pesa más:</T>
          <T x={124} y={294} size={16} bold color={CAL.ok}>azucarera junto al campo</T>
          <Flecha x1={266} y1={222} x2={318} y2={222} width={1.8} />
          <Icono t="fabrica" x={350} y={214} s={0.85} />
          <Icono t="casa" x={422} y={214} s={0.95} n="mercado" size={16} />
          <T x={356} y={274} size={16}>el producto pesa más:</T>
          <T x={356} y={294} size={16} bold color={CAL.ok}>refrescos junto al mercado</T>
        </>
      )}
    </Hoja>
  );
}

const lista = ["cortar", "lijar", "pintar"];
function LineaFuncionalFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Distribución por producto, en línea, y distribución funcional, por secciones">
      <Marco x={8} y={8} w={464} h={118} n="Por producto, o en línea" color={CAL.f}>
        <Ruta pts={[[20, 82], [462, 82]]} />
        {[...lista, "montar"].map((m, k) => <Puesto key={m} x={88 + k * 102} y={82} n={m} />)}
      </Marco>
      {beat >= 1 && (
        <Marco x={8} y={138} w={464} h={174} n="" color={CAL.ok}>
          <T x={240} y={158} size={18} bold color={CAL.ok}>Funcional, o por secciones</T>
          {lista.map((m, k) => {
            const x = 18 + k * 150;
            return (
              <g key={m}>
                <rect x={x} y={168} width={144} height={136} rx={8} fill={CAL.okTint} stroke={CAL.ok} strokeWidth={1.3} strokeDasharray="6 4" />
                {[0, 1].map((i) => <Icono key={i} t="maquina" x={x + 38 + i * 68} y={194} s={0.72} />)}
                <T x={x + 72} y={298} size={18} bold color={CAL.ok}>{m}</T>
              </g>
            );
          })}
          <Ruta pts={[[56, 218], [56, 236], [356, 236], [356, 218]]} color={CAL.p} />
          <Ruta pts={[[424, 218], [424, 262], [206, 262], [206, 218]]} color={CAL.bad} dashed />
        </Marco>
      )}
    </Hoja>
  );
}

function FijaUFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Distribución de posición fija alrededor de un barco y célula en U">
      <Marco x={8} y={8} w={464} h={132} n="Posición fija" color={CAL.p}>
        <path d="M 170 74 H 286 L 326 92 L 286 110 H 170 Q 158 92 170 74 Z" fill="#cbd5e1" stroke="#334155" strokeWidth={1.8} strokeLinejoin="round" />
        <rect x={192} y={82} width={52} height={20} rx={3} fill="#f8fafc" stroke="#334155" strokeWidth={1.4} />
        <Icono t="operario" x={52} y={70} s={0.85} />
        <Icono t="maquina" x={64} y={112} s={0.75} />
        <Icono t="materia" x={428} y={66} s={0.75} />
        <Icono t="operario" x={416} y={112} s={0.85} />
        <Flecha x1={92} y1={72} x2={156} y2={84} color={CAL.p} />
        <Flecha x1={92} y1={112} x2={156} y2={102} color={CAL.p} />
        <Flecha x1={398} y1={68} x2={326} y2={82} color={CAL.p} />
        <Flecha x1={390} y1={114} x2={326} y2={102} color={CAL.p} />
        <T x={240} y={131} size={16} color={CAL.muted}>el producto no se mueve</T>
      </Marco>
      {beat >= 1 && (
        <Marco x={8} y={152} w={464} h={160} n="" color={CAL.ok}>
          <T x={16} y={174} size={18} bold anchor="start" color={CAL.ok}>Celular, en U</T>
          <Ruta pts={[[116, 192], [418, 192], [418, 284], [116, 284]]} color={CAL.p} />
          {[0, 1, 2].map((k) => <Puesto key={`a${k}`} x={184 + k * 82} y={188} n={String(k + 1)} w={62} h={52} s={0.55} color={CAL.ok} />)}
          {[0, 1, 2].map((k) => <Puesto key={`b${k}`} x={348 - k * 82} y={280} n={String(k + 4)} w={62} h={52} s={0.55} color={CAL.ok} />)}
          <Icono t="operario" x={266} y={232} s={0.72} />
          <T x={110} y={198} size={17} bold anchor="end" color={CAL.p}>entrada</T>
          <T x={110} y={290} size={17} bold anchor="end" color={CAL.p}>salida</T>
        </Marco>
      )}
    </Hoja>
  );
}

/** Centros de los seis huecos de la U, desde la entrada hasta la salida. */
const HUECOS: readonly [number, number][] = [[152, 74], [272, 74], [392, 74], [392, 244], [272, 244], [152, 244]];

export default function E08Planta() {
  const [state, setState] = useNotebookState("emp5-08", INITIAL, validate);
  const [marcada, setMarcada] = useState<number | null>(null);
  const result = state.checked ? checkR8(state.orden) : null;
  const pulsa = (h: number) => {
    if (marcada === null) return setMarcada(h);
    setMarcada(null);
    if (marcada !== h) setState((s) => ({ orden: intercambia(s.orden, marcada, h), checked: false }));
  };
  // Recorrido de la pieza: pasa por las máquinas en el orden del proceso, estén donde estén.
  const pasos = MAQUINAS_8.map((_, m) => HUECOS[state.orden.indexOf(m)]!);
  const hacia = ([x, y]: readonly [number, number]): [number, number] => [x, y < 160 ? y + 34 : y - 34];
  return (
    <Leccion
      id="emp5-08"
      title="Capacidad, localización y planta"
      level={levelEmpresa(5)}
      dudas={E08_DOUBTS}
      onReset={() => {
        setMarcada(null);
        setState(INITIAL);
      }}
      teoria={[
        {
          titulo: "Cuánto producir y dónde",
          eyebrow: "capacidad y localización",
          figura: (beat) => <CapacidadFigure beat={beat} />,
          textos: [
            <div key="a">
              <p>La <strong>capacidad</strong> es lo que se puede producir por unidad de tiempo en condiciones normales. En una línea la fija el puesto más lento, el <strong>cuello de botella</strong>.</p>
              <Note>Capacidad no es lo que se produce, ni el tamaño de la plantilla.</Note>
            </div>,
            <div key="b">
              <p>La <strong>localización</strong> es una inversión difícil de corregir. Cuentan criterios <strong>tangibles</strong>, como el transporte, los salarios, el suelo o los impuestos, e <strong>intangibles</strong>, como la formación o la calidad de vida.</p>
            </div>,
          ],
        },
        {
          titulo: "En línea o por secciones",
          eyebrow: "distribución en planta (1)",
          figura: (beat) => <LineaFuncionalFigure beat={beat} />,
          textos: [
            <p key="a"><strong>Por producto:</strong> las máquinas siguen el orden del proceso. Hay poco transporte y un ritmo alto, pero una avería lo para todo. Es la de la producción en masa y continua.</p>,
            <div key="b">
              <p><strong>Funcional:</strong> se juntan las máquinas del mismo tipo y cada producto hace su camino. Es flexible y pide menos inversión, pero hay más transporte y más espera. Es la de los lotes.</p>
              <Note>Un hospital es funcional: radiografías, análisis y consultas, y cada paciente con su recorrido.</Note>
            </div>,
          ],
        },
        {
          titulo: "Posición fija y célula en U",
          eyebrow: "distribución en planta (2)",
          figura: (beat) => <FijaUFigure beat={beat} />,
          textos: [
            <p key="a"><strong>Posición fija:</strong> el producto está quieto porque es muy grande o pesado, y se acercan a él operarios, máquinas y materiales. Es la de los proyectos: barcos, puentes, edificios.</p>,
            <div key="b">
              <p><strong>Celular en U:</strong> la pieza entra por un brazo y sale por el otro. Una persona, en el centro, atiende varias máquinas sin seguir su orden. Es la del justo a tiempo.</p>
              <Note>Si baja la demanda, la U puede funcionar con menos operarios, y cada uno lleva más máquinas.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se hace: elegir la distribución",
        lead: "La distribución en planta sigue al sistema productivo. Busca mover poco el material, evitar los cuellos de botella y aprovechar el espacio con seguridad.",
        caption: "Una pregunta lleva a la siguiente.",
        steps: [
          { tex: renglones("¿se puede mover el producto?", "no: posición fija"), reason: "Empezamos por el tamaño: un barco no va de máquina en máquina." },
          { tex: renglones("¿muchas unidades iguales?", "sí: por producto"), reason: "Si todas hacen el mismo camino, ponemos las máquinas en ese orden." },
          { tex: renglones("¿muchos productos distintos?", "sí: funcional"), reason: "Si cada uno hace un recorrido, agrupamos las máquinas por tipo." },
          { tex: renglones("¿familias de piezas parecidas y lotes pequeños?", "sí: célula en U"), reason: "Si buscamos flujo y flexibilidad a la vez, montamos una célula por familia." },
        ],
      }}
      reto={{
        titulo: "Reto: monta la célula en U",
        lead: "La pieza se corta, se dobla, se taladra, se suelda, se pinta y se revisa. Coloca las máquinas para que recorra la U sin cruzarse.",
        caption: "Pulsa dos máquinas para intercambiarlas. La línea morada es el recorrido de la pieza.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: seis máquinas en U y el recorrido de la pieza" interactive>
            <T x={10} y={80} size={18} bold anchor="start" color={CAL.p}>entrada</T>
            <T x={10} y={250} size={18} bold anchor="start" color={CAL.p}>salida</T>
            {HUECOS.map(([x, y], h) => {
              const m = state.orden[h]!;
              const c = marcada === h ? CAL.g : result?.ok ? CAL.ok : CAL.f;
              return (
                <g key={h} {...pulsable(`Hueco ${h + 1}: ${MAQUINAS_8[m]}${marcada === h ? ", elegida" : ""}`, () => pulsa(h))}>
                  <Puesto x={x} y={y} n={MAQUINAS_8[m]!} w={98} h={68} s={0.7} size={18} color={c} />
                  {marcada === h && <rect x={x - 54} y={y - 39} width={108} height={78} rx={10} fill="none" stroke={CAL.g} strokeWidth={2.6} strokeDasharray="6 4" />}
                </g>
              );
            })}
            {pasos.slice(1).map((p, k) => {
              const [u, v] = [hacia(pasos[k]!), hacia(p)];
              // En el mismo lado de la U, la línea baja al pasillo para no pisar las máquinas.
              const pts: [number, number][] = u[1] === v[1] ? [u, [u[0] + (v[0] > u[0] ? 14 : -14), u[1] + (u[1] < 160 ? 16 : -16)], [v[0] - (v[0] > u[0] ? 14 : -14), v[1] + (v[1] < 160 ? 16 : -16)], v] : [u, v];
              return <Ruta key={k} pts={pts} width={2.6} color={result?.ok ? CAL.ok : CAL.p} />;
            })}
          </Hoja>
        ),
      }}
    />
  );
}
