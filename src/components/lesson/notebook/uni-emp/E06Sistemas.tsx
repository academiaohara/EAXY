"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Flecha, Hoja, Icono, Leccion, Marco, Ordenar, levelEmpresa, tinte } from "./dibujo";
import { Camisa, T } from "./tema5-piezas";
import { INICIAL_6, PRODUCTOS_6, checkR6, renglones } from "./tema5";
import { E06_DOUBTS } from "./tema5-dudas";

/** Empresa; Tema 5; 6. Tipos de sistemas productivos. */

type State = { orden: number[]; checked: boolean };
const INITIAL: State = { orden: [...INICIAL_6], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.orden) && s.orden.length === PRODUCTOS_6.length && [...s.orden].sort().every((v, k) => v === k) ? { orden: s.orden, checked: s.checked === true } : INITIAL;
};

const GAMA = [
  { n: "proyecto", c: CAL.p },
  { n: "artesanal", c: CAL.ok },
  { n: "lotes", c: CAL.ok },
  { n: "masa", c: CAL.f },
  { n: "continua", c: CAL.f },
];
function GamaFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Los cinco sistemas, de mucha variedad y poco volumen a mucho volumen y poca variedad">
      <Flecha x1={46} y1={270} x2={46} y2={16} width={1.8} />
      <Flecha x1={46} y1={270} x2={466} y2={270} width={1.8} />
      <T x={58} y={28} size={18} bold anchor="start">variedad</T>
      <T x={462} y={294} size={18} bold anchor="end">volumen</T>
      {GAMA.map((g, k) => {
        const [x, y] = [104 + k * 76, 62 + k * 42];
        return (
          <g key={g.n}>
            <rect x={x - 45} y={y - 17} width={90} height={34} rx={8} fill={tinte(g.c)} stroke={g.c} strokeWidth={1.8} />
            <T x={x} y={y + 6} size={18} bold color={g.c}>{g.n}</T>
          </g>
        );
      })}
      {beat >= 1 && (
        <>
          <T x={318} y={88} size={18} bold color={CAL.ok} anchor="start">flexibles</T>
          <T x={318} y={110} size={16} color={CAL.muted} anchor="start">artesanal y lotes</T>
          <path d="M 312 104 H 240" stroke={CAL.ok} strokeWidth={1.6} strokeDasharray="5 4" />
          <T x={210} y={214} size={18} bold color={CAL.f}>flujo lineal</T>
          <T x={210} y={236} size={16} color={CAL.muted}>masa y continua</T>
        </>
      )}
    </Hoja>
  );
}

function FlexibleFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Producción por proyecto, artesanal y por lotes">
      <Marco x={10} y={12} w={460} h={132} n="Por proyecto: una sola unidad" color={CAL.p}>
        <path d="M 150 104 H 330 L 314 128 H 172 Z" fill="#cbd5e1" stroke="#334155" strokeWidth={1.7} strokeLinejoin="round" />
        <path d="M 196 104 V 80 H 262 V 104 M 212 80 V 62 H 240 V 80" fill="#f8fafc" stroke="#334155" strokeWidth={1.6} strokeLinejoin="round" />
        {[206, 224, 242].map((x) => <circle key={x} cx={x} cy={93} r={3.6} fill="#dbeafe" stroke="#334155" strokeWidth={1} />)}
        <Icono t="operario" x={66} y={86} s={1.1} />
        <Icono t="operario" x={414} y={86} s={1.1} />
        <Flecha x1={96} y1={104} x2={140} y2={104} color={CAL.p} />
        <Flecha x1={384} y1={104} x2={340} y2={104} color={CAL.p} />
      </Marco>
      {beat >= 1 && (
        <Marco x={10} y={158} w={222} h={148} n="Artesanal" color={CAL.ok}>
          <Icono t="operario" x={58} y={218} s={1.15} />
          {[CAL.f, CAL.p, CAL.g].map((c, k) => <Camisa key={c} x={116 + k * 40} y={222} s={1.3} color={c} />)}
          <T x={121} y={274} size={17}>cada pieza, distinta</T>
        </Marco>
      )}
      {beat >= 2 && (
        <Marco x={248} y={158} w={222} h={148} n="Por lotes" color={CAL.ok}>
          {[CAL.f, CAL.f, CAL.f, CAL.g, CAL.g, CAL.g].map((c, k) => <Camisa key={k} x={276 + k * 30 + (k > 2 ? 14 : 0)} y={222} s={1.05} color={c} />)}
          <T x={359} y={274} size={17}>una tanda y se cambia</T>
        </Marco>
      )}
    </Hoja>
  );
}

function LinealFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Producción en masa en una cadena y producción continua en una planta de proceso">
      <Marco x={10} y={12} w={460} h={142} n="En masa: cadena de montaje" color={CAL.f}>
        {[86, 202, 318].map((x) => <Icono key={x} t="operario" x={x} y={66} s={0.95} />)}
        <rect x={34} y={112} width={412} height={14} rx={7} fill="#94a3b8" stroke="#334155" strokeWidth={1.5} />
        {[52, 140, 228, 316, 428].map((x) => <circle key={x} cx={x} cy={119} r={4} fill="#fff" stroke="#334155" strokeWidth={1.1} />)}
        {[86, 202, 318, 410].map((x) => (
          <g key={x}>
            <path d={`M ${x - 22} 106 V 98 L ${x - 13} 97 L ${x - 7} 90 H ${x + 8} L ${x + 14} 97 L ${x + 22} 99 V 106 Z`} fill={CAL.fTint} stroke={CAL.f} strokeWidth={1.6} strokeLinejoin="round" />
            <circle cx={x - 12} cy={107} r={4.5} fill="#334155" />
            <circle cx={x + 12} cy={107} r={4.5} fill="#334155" />
          </g>
        ))}
        <T x={240} y={146} size={16} color={CAL.muted}>el mismo producto, unidad a unidad</T>
      </Marco>
      {beat >= 1 && (
        <Marco x={10} y={168} w={460} h={142} n="Continua: el flujo no se detiene" color={CAL.f}>
          <path d="M 96 244 H 400" stroke="#334155" strokeWidth={13} />
          <path d="M 96 244 H 400" stroke="#dbeafe" strokeWidth={9} />
          {[[64, 40], [214, 34], [326, 34]].map(([x, w], k) => (
            <g key={x}>
              <path d={`M ${x! - w! / 1.5} 210 V 272 A ${w! / 1.5} 8 0 0 0 ${x! + w! / 1.5} 272 V 210 Z`} fill="#e2e8f0" stroke="#334155" strokeWidth={1.6} />
              <ellipse cx={x} cy={210} rx={w! / 1.5} ry={8} fill="#f8fafc" stroke="#334155" strokeWidth={1.6} />
              {k > 0 && <circle cx={x} cy={242} r={8} fill={CAL.gTint} stroke={CAL.g} strokeWidth={1.8} />}
            </g>
          ))}
          <Flecha x1={400} y1={244} x2={446} y2={244} width={4} color={CAL.f} />
          <T x={240} y={303} size={16} color={CAL.muted}>gasolina, papel, electricidad</T>
        </Marco>
      )}
    </Hoja>
  );
}

export default function E06Sistemas() {
  const [state, setState] = useNotebookState("emp5-06", INITIAL, validate);
  const result = state.checked ? checkR6(state.orden) : null;
  return (
    <Leccion
      id="emp5-06"
      title="Tipos de sistemas productivos"
      level={levelEmpresa(5)}
      dudas={E06_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Variedad o volumen",
          eyebrow: "los cinco sistemas, en un dibujo",
          figura: (beat) => <GamaFigure beat={beat} />,
          textos: [
            <p key="a">Un sastre hace cualquier traje, pero pocos. Una fábrica de tornillos hace millones, pero iguales. Al ganar <strong>volumen</strong> se pierde <strong>variedad</strong>.</p>,
            <div key="b">
              <p>En los sistemas <strong>flexibles</strong> manda la variedad; en los de <strong>flujo lineal</strong>, el volumen. Hacia la derecha baja el coste por unidad y el trabajo se divide más.</p>
              <Note>El sistema justo a tiempo intenta tener las dos cosas. Se ve en la lección siguiente.</Note>
            </div>,
          ],
        },
        {
          titulo: "Proyecto, artesanal y lotes",
          eyebrow: "poco volumen y mucha variedad",
          figura: (beat) => <FlexibleFigure beat={beat} />,
          textos: [
            <p key="a"><strong>Por proyecto:</strong> una unidad grande y única, como un barco o un puente. Tarda mucho, es cara y difícil de planificar.</p>,
            <p key="b"><strong>Artesanal:</strong> pocas unidades, adaptadas a cada cliente, con trabajadores cualificados y máquinas de uso general.</p>,
            <div key="c">
              <p><strong>Por lotes:</strong> una tanda de un modelo y, después, otra de otro. Hay más volumen y menos variedad que en la artesanal.</p>
              <Note>Entre lote y lote hay que ajustar las máquinas, y mientras tanto no se produce.</Note>
            </div>,
          ],
        },
        {
          titulo: "En masa y continua",
          eyebrow: "mucho volumen y poca variedad",
          figura: (beat) => <LinealFigure beat={beat} />,
          textos: [
            <p key="a"><strong>En masa</strong>, o en serie: productos iguales en una cadena, con máquinas especializadas y tareas simples que piden poca cualificación. Muchos costes fijos y poco coste por unidad.</p>,
            <div key="b">
              <p><strong>Continua:</strong> el material fluye sin parar por equipos automáticos, con muy pocos trabajadores. Parar y arrancar sale caro.</p>
              <Note tone="red">En la cadena, una avería en un puesto para a todos los demás.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se hace: reconocer el sistema",
        lead: "Los enunciados describen una fábrica. Tres preguntas bastan para saber su sistema.",
        caption: "Se empieza por el volumen.",
        steps: [
          { tex: renglones("una unidad única y grande: proyecto"), reason: "Miramos primero si se hace un solo producto, que suele quedarse quieto." },
          { tex: renglones("pocas y a medida: artesanal", "tandas de cada modelo: lotes"), reason: "Si hay variedad, miramos si cada unidad es distinta o si salen en tandas iguales." },
          { tex: renglones("muchas, iguales y contables: masa"), reason: "Si el producto no cambia y se cuenta por unidades, es una cadena." },
          { tex: renglones("un flujo que no para: continua"), reason: "Si se mide en litros, toneladas o kWh y no se detiene, es continua." },
        ],
      }}
      reto={{
        titulo: "Reto: de menos a más volumen",
        lead: "Ordena estas producciones: arriba, la de menos volumen y más variedad; abajo, la de más volumen y menos variedad.",
        caption: "Pulsa las flechas para intercambiar dos filas.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: cinco producciones para ordenar por volumen" interactive>
            <Ordenar filas={PRODUCTOS_6} orden={state.orden} ok={result?.ok === true} onCambia={(orden) => setState({ orden, checked: false })} />
          </Hoja>
        ),
      }}
    />
  );
}
